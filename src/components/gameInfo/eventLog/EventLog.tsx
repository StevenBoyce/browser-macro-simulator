import { RootState } from "@/store";
import { useSelector } from "react-redux";

const EventLog: React.FC = () => {
  const eventLog = useSelector((state: RootState) => state.game.eventLog);
  return (
    <div className="event-log">
      <h3 style={{ fontWeight: "bold", marginBottom: "8px", fontSize: "16px" }}>Event Log:</h3>
      {eventLog.map((key, index) => (
        <div key={index} className="event-log-entry">
          {key}
        </div>
      ))}
    </div>
  );
};

export default EventLog;
