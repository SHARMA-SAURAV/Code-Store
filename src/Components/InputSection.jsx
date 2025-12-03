import { Card, Form, Row, Col, Button } from 'react-bootstrap';

function InputSection({ 
  selectedModel, 
  needsSecondInput, 
  expressionInput1, 
  expressionInput2, 
  setExpressionInput1, 
  setExpressionInput2, 
  onConvert 
}) {
  const getInput1Label = () => {
    if (selectedModel === 'PrePost_to_In') return 'Preorder Traversal';
    if (needsSecondInput) return 'Inorder Traversal';
    return 'Enter Expression       ';
  };

  const getInput2Label = () => {
    if (selectedModel === 'InPre_to_Post') return 'Preorder Traversal';
    if (selectedModel === 'InPost_to_Pre' || selectedModel === 'PrePost_to_In') return 'Postorder Traversal';
    return 'Second Input';
  };

  return (
    <Card className="input-section-card mb-4">
      <Card.Header className="input-section-header">
        Input Fields
      </Card.Header>
      <Card.Body>
        <Row>
          <Col md={needsSecondInput ? 6 : 12}>
            <Form.Group className="mb-3">
              <Form.Label className="fw-semibold">{getInput1Label()}</Form.Label>
              <Form.Control
                type="text"
                value={expressionInput1}
                onChange={(e) => setExpressionInput1(e.target.value)}
                // placeholder="e.g., A+B*C"
                placeholder='Plese Enter Your Expression'
                className="input-field"
                style={{width: "500px", margin: "20px"}}
              />
            </Form.Group>
          </Col>

          {needsSecondInput && (
            <Col md={6}>
              <Form.Group className="mb-3">
                <Form.Label className="fw-semibold">{getInput2Label()}</Form.Label>
                <Form.Control
                  type="text"
                  value={expressionInput2}
                  onChange={(e) => setExpressionInput2(e.target.value)}
                  placeholder="e.g., D B E A C"
                  className="input-field"
                   style={{width: "500px", margin: "8px"}}
                />
              </Form.Group>
            </Col>
          )}
        </Row>

        <div className="text-center">
          <Button 
            variant="primary" 
            size="lg" 
            onClick={onConvert}
            className="convert-btn px-5"
          >
            I want that two maps instead of one in first map we will show simulation only and in second map we will show the path from source and destination what we are currently doing in one map 

            Convert
          </Button>
        </div>
      </Card.Body>
    </Card>
  );
}

export default InputSection;