// src/components/ConversionCards.jsx
// ===================================
import { Row, Col, Card, Button } from 'react-bootstrap';

function ConversionCards({ selectedModel, onModelChange }) {
  const expressionConversions = [
    { value: 'infix_postfix', label: 'Infix → Postfix' },
    { value: 'infix_prefix', label: 'Infix → Prefix' },
    { value: 'Postfix_infix', label: 'Postfix → Infix' },
    { value: 'Postfix_prefix', label: 'Postfix → Prefix' },
    { value: 'Prefix_infix', label: 'Prefix → Infix' },
    { value: 'Prefix_postfix', label: 'Prefix → Postfix' },
  ];

  const treeTraversals = [
    { value: 'InPre_to_Post', label: 'In + Pre → Post' },
    { value: 'InPost_to_Pre', label: 'In + Post → Pre' },
    { value: 'PrePost_to_In', label: 'Pre + Post → In' },
  ];

  const binaryConversions = [
    { value: 'binary_decimal', label: 'Binary → Decimal' },
    { value: 'binary_hex', label: 'Binary → Hex ' },
    { value: 'decimal_binary', label: 'Decimal → Binary' },
    { value: 'decimal_fraction', label: 'Decimal → Fraction' },
    { value: 'decimal_hex', label: 'Decimal → Hex' },
    { value: 'decimal_Octal', label: 'Decimal → Octal' },
    { value: 'decimal_Percent', label: 'Decimal → Percent' },
    { value: 'fraction_decimal', label: 'Fraction → Decimal' },
    { value: 'fraction_percent', label: 'Fraction → Percent' },
    { value: 'hex-decimal', label: 'Hexadecimal → Decimal' },
    { value: 'octal-decimal', label: 'Octal → Decimal' },
  ];


  return (
    <Row className="conversion-grid mb-4">
      {/* Expression Conversion */}
      <Col md={4} className="mb-3">
        <Card className="conversion-category-card h-100">
          <Card.Header className="category-card-header">
            Expression Conversion
          </Card.Header>
          <Card.Body className="p-2">
            <div className="conversion-options">
              {expressionConversions.map((conv) => (
                <Button
                  key={conv.value}
                  variant={selectedModel === conv.value ? 'primary' : 'outline-primary'}
                  size="sm"
                  className="w-100 mb-2"
                  onClick={() => onModelChange(conv.value)}
                >
                  {conv.label}
                </Button>
              ))}
            </div>
          </Card.Body>
        </Card>
      </Col>

      {/* Tree Traversal */}
      <Col md={4} className="mb-3">
        <Card className="conversion-category-card h-100">
          <Card.Header className="category-card-header">
            Tree Traversal
          </Card.Header>
          <Card.Body className="p-2">
            <div className="conversion-options">
              {treeTraversals.map((conv) => (
                <Button
                  key={conv.value}
                  variant={selectedModel === conv.value ? 'success' : 'outline-success'}
                  size="sm"
                  className="w-100 mb-2"
                  onClick={() => onModelChange(conv.value)}
                >
                  {conv.label}
                </Button>
              ))}
            </div>
          </Card.Body>
        </Card>
      </Col>

      {/* Binary Converter (Placeholder) */}
      <Col md={4} className="mb-3">
        <Card className="conversion-category-card h-100">
          <Card.Header className="category-card-header">
            Binary Converter
          </Card.Header>
          <Card.Body className="p-2">
            <div className="conversion-options">
              {binaryConversions.map((conv) => (
                <Button
                  key={conv.value}
                  variant={selectedModel === conv.value ? 'warning' : 'outline-warning'}
                  size="sm"
                  className="w-100 mb-2"
                  onClick={() => onModelChange(conv.value)}
                >
                  {conv.label}
                </Button>
              ))}
            </div>
          </Card.Body>
        </Card>
      </Col>
    </Row>
  );
}

export default ConversionCards;