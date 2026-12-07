const express = require('express');
const path = require('path');
const app = express();
const PORT = 4000;

app.use(express.json());
app.use(express.static(path.join(__dirname, 'public')));

// Explicitly serve index.html on the home route
app.get('/', (req, res) => {
  res.sendFile(path.join(__dirname, 'public', 'index.html'));
});

let events = [
  { id: 1, title: "Agile & Scrum Workshop", club: "Coding Club", date: "2026-12-15", seats: 30, registered: 12 },
  { id: 2, title: "Web Dev Hackathon", club: "CSI Student Chapter", date: "2026-12-20", seats: 50, registered: 49 }
];

app.get('/api/events', (req, res) => {
  res.json(events);
});

app.post('/api/events', (req, res) => {
  const { title, club, date, seats } = req.body;
  if (!title || !club || !date || !seats) {
    return res.status(400).json({ error: "All fields are required" });
  }
  const newEvent = {
    id: events.length + 1,
    title,
    club,
    date,
    seats: parseInt(seats),
    registered: 0
  };
  events.push(newEvent);
  res.status(201).json(newEvent);
});

app.post('/api/events/:id/rsvp', (req, res) => {
  const event = events.find(e => e.id === parseInt(req.params.id));
  if (!event) return res.status(404).json({ error: "Event not found" });
  if (event.registered >= event.seats) {
    return res.status(400).json({ error: "Event is full!" });
  }
  event.registered += 1;
  res.json({ message: "RSVP confirmed!", event });
});

app.listen(PORT, () => {
  console.log(`CampusPulse running at http://localhost:${PORT}`);
});
