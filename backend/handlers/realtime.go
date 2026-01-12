package handlers

import (
	"net/http"
	"time"

	"github.com/MobilityData/gtfs-realtime-bindings/golang/gtfs"
	"github.com/gin-gonic/gin"
	"google.golang.org/protobuf/proto"
)

// GetVehiclePositions serves a GTFS Realtime VehiclePositions feed
func GetVehiclePositions(c *gin.Context) {
	// Create a new FeedMessage
	feed := &gtfs.FeedMessage{
		Header: &gtfs.FeedHeader{
			GtfsRealtimeVersion: proto.String("2.0"),
			Timestamp:           proto.Uint64(uint64(time.Now().Unix())),
		},
		Entity: []*gtfs.FeedEntity{
			{
				Id: proto.String("vehicle-1"),
				Vehicle: &gtfs.VehiclePosition{
					Trip: &gtfs.TripDescriptor{
						TripId: proto.String("trip-101"),
					},
					Position: &gtfs.Position{
						Latitude:  proto.Float32(-7.4475), // Purbalingga center approximate
						Longitude: proto.Float32(109.3630),
					},
					Timestamp: proto.Uint64(uint64(time.Now().Unix())),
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
