import { Card } from 'react-bootstrap';

function OutputSection({ output }) {
  return (
    <Card className="output-card">
      <Card.Header className="output-card-header">
        Output
      </Card.Header>
      <Card.Body>
        <div className="output-display">
          <code>{output}</code>
        </div>
      </Card.Body>
    </Card>
  );
}

export default OutputSection;