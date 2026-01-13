package handlers

import (
	"gtfs-cms/database"
	"gtfs-cms/models"
	"math"
	"net/http"
	"sync"
	"time"

	"github.com/MobilityData/gtfs-realtime-bindings/golang/gtfs"
	"github.com/gin-gonic/gin"
	"google.golang.org/protobuf/proto"
)

var (
	// Cache the path to avoid DB hits on every poll
	cachedPath     []models.ShapePoint
	cachedPathOnce sync.Once
	// The Shape ID to simulate (matches seed_purbalingga.sql)
	simulationShapeID = "SHP_K1"
)

// ensurePathLoaded fetches the shape points from the DB once
func ensurePathLoaded() {
	cachedPathOnce.Do(func() {
		var points []models.ShapePoint
		// Fetch points sorted by sequence
		result := database.DB.Where("shape_id = ?", simulationShapeID).Order("sequence asc").Find(&points)
		if result.Error != nil || len(points) < 2 {
			// Fallback if DB is empty or fails, just to prevent crash
			cachedPath = []models.ShapePoint{
				{Lat: -7.39665, Lon: 109.35850},
				{Lat: -7.38805, Lon: 109.36330},
			}
			return
		}
		cachedPath = points
	})
}

// GetVehiclePositions serves a GTFS Realtime VehiclePositions feed
func GetVehiclePositions(c *gin.Context) {
	ensurePathLoaded()

	// Calculate position based on time
	// Complete the loop every 60 seconds (slower for realism)
	now := time.Now().Unix()
	cycleDuration := int64(60)
	progress := now % cycleDuration

	// Determine current segment index
	// N points = N-1 segments
	totalSegments := len(cachedPath) - 1
	if totalSegments < 1 {
		c.JSON(http.StatusInternalServerError, gin.H{"error": "Invalid shape data"})
		return
	}

	segmentDuration := float64(cycleDuration) / float64(totalSegments)
	currentSegmentIndex := int(float64(progress) / segmentDuration)
	
	// Ensure we don't go out of bounds
	if currentSegmentIndex >= totalSegments {
		currentSegmentIndex = totalSegments - 1
	}

	// Get points for current segment
	currentPos := cachedPath[currentSegmentIndex]
	nextPos := cachedPath[currentSegmentIndex+1]

	// Calculate interpolation factor (0.0 to 1.0) within the segment
	segmentStartTime := float64(currentSegmentIndex) * segmentDuration
	segmentProgress := float64(progress) - segmentStartTime
	t := float64(segmentProgress / segmentDuration)

	// Interpolate Lat/Lon
	lat := currentPos.Lat + (nextPos.Lat-currentPos.Lat)*t
	lon := currentPos.Lon + (nextPos.Lon-currentPos.Lon)*t

	// Calculate bearing (basic)
	y := math.Sin(float64(nextPos.Lon-currentPos.Lon)) * math.Cos(float64(nextPos.Lat))
	x := math.Cos(float64(currentPos.Lat))*math.Sin(float64(nextPos.Lat)) -
		math.Sin(float64(currentPos.Lat))*math.Cos(float64(nextPos.Lat))*math.Cos(float64(nextPos.Lon-currentPos.Lon))
	bearing := float32(math.Atan2(y, x) * 180 / math.Pi)
	if bearing < 0 {
		bearing += 360
	}

	// Create a new FeedMessage
	feed := &gtfs.FeedMessage{
		Header: &gtfs.FeedHeader{
			GtfsRealtimeVersion: proto.String("2.0"),
			Timestamp:           proto.Uint64(uint64(now)),
		},
		Entity: []*gtfs.FeedEntity{
			{
				Id: proto.String("vehicle-1"),
				Vehicle: &gtfs.VehiclePosition{
					Trip: &gtfs.TripDescriptor{
						TripId: proto.String("1"), // ID from seed_purbalingga.sql
						RouteId: proto.String("1"),
					},
					Position: &gtfs.Position{
						Latitude:  proto.Float32(float32(lat)),
						Longitude: proto.Float32(float32(lon)),
						Bearing:   proto.Float32(bearing),
					},
					Timestamp: proto.Uint64(uint64(now)),
					Vehicle: &gtfs.VehicleDescriptor{
						Id: proto.String("BUS-01"),
						Label: proto.String("K1 - Trans Purbalingga"),
					},
				},
			},
		},
	}

	// Serialize to binary format
	data, err := proto.Marshal(feed)
	if err != nil {
		c.JSON(http.StatusInternalServerError, gin.H{"error": "Failed to generate realtime feed"})
		return
	}

	// Set appropriate headers for binary GTFS-RT
	c.Header("Content-Type", "application/x-protobuf")
	c.Data(http.StatusOK, "application/x-protobuf", data)
}
