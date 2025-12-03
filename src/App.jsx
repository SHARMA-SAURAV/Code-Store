// src/App.jsx
import { useState } from 'react';
import { Container, Row, Col, Alert } from 'react-bootstrap';
import './App.css';

// Import components
import Navbar from '../src/Components/Navbar.jsx';
import ConversionCards from '../src/Components/ConversionCards';
import InputSection from '../src/Components/InputSection';
import OutputSection from '../src/Components/OutputSection';

// Import your actual conversion functions
import {
  infixToPostfix, infixToPrefix, postfixToInfix,
  postfixToPrefix, prefixToInfix, prefixToPostfix,
  binaryToDecimal, decimalToBinary, hexToDecimal
} from './utils/conversionUtils';

import {
  inPreToPost, inPostToPre, prePostToIn
} from './utils/treeTraversalUtils';

function App() {
  const [selectedModel, setSelectedModel] = useState('');
  const [expressionInput1, setExpressionInput1] = useState('');
  const [expressionInput2, setExpressionInput2] = useState('');
  const [convertedOutput, setConvertedOutput] = useState('');
  const [error, setError] = useState('');

  const handleModelChange = (newModelValue) => {
    setSelectedModel(newModelValue);
    setExpressionInput1('');
    setExpressionInput2('');
    setConvertedOutput('');
    setError('');
  };

  const handleConversion = () => {
    setError('');
    setConvertedOutput('');

    if (!selectedModel || !expressionInput1) {
      setError("Please select a conversion type and enter an input expression.");
      return;
    }

    let result = '';
    try {
      switch (selectedModel) {
        case 'infix_postfix': result = infixToPostfix(expressionInput1); break;
        case 'infix_prefix': result = infixToPrefix(expressionInput1); break;
        case 'Postfix_infix': result = postfixToInfix(expressionInput1); break;
        case 'Postfix_prefix': result = postfixToPrefix(expressionInput1); break;
        case 'Prefix_infix': result = prefixToInfix(expressionInput1); break;
        case 'Prefix_postfix': result = prefixToPostfix(expressionInput1); break;

        case 'binary_decimal':
          result = binaryToDecimal(expressionInput1);
          break;
        case 'decimal_binary':
          result = decimalToBinary(expressionInput1);
          break;
        case 'hex_decimal':
          result = hexToDecimal(expressionInput1);
          break;


        case 'InPre_to_Post':
          if (!expressionInput2) throw new Error("Please enter both Inorder and Preorder traversals.");
          result = inPreToPost(expressionInput1, expressionInput2);
          break;
        case 'InPost_to_Pre':
          if (!expressionInput2) throw new Error("Please enter both Inorder and Postorder traversals.");
          result = inPostToPre(expressionInput1, expressionInput2);
          break;
        case 'PrePost_to_In':
          if (!expressionInput2) throw new Error("Please enter both Preorder and Postorder traversals.");
          result = prePostToIn(expressionInput1, expressionInput2);
          break;
        default:
          throw new Error("Invalid conversion selected.");
      }
      setConvertedOutput(result);
    } catch (err) {
      setError(err.message);
    }
  };

  const needsSecondInput = selectedModel === 'InPre_to_Post' || selectedModel === 'InPost_to_Pre' || selectedModel === 'PrePost_to_In';

  return (
    <div className="app-container">
      <Navbar />

      <Container fluid>
        <Row className="justify-content-center">
          {/* Left Ad Space */}
          <Col lg={3} xl={4} className="d-none d-lg-block ad-space-left">
            {/* Your ads can go here */}
          </Col>

          {/* Main Content */}
          <Col xs={12} lg={6} xl={4} className="main-content">
            {/* Header */}
            <div className="text-center header-section">
              <h1 className="main-title">Expression and Tree Conversion</h1>
            </div>

            {/* Conversion Cards */}
            <ConversionCards
              selectedModel={selectedModel}
              onModelChange={handleModelChange}
            />

            {/* Warning for PrePost_to_In */}
            {selectedModel === 'PrePost_to_In' && (
              <Alert variant="warning" className="mb-3">
                <strong>⚠️ Note:</strong> This conversion requires space-separated expressions and is only guaranteed correct for Full Binary Trees.
              </Alert>
            )}

            {/* Error Alert */}
            {error && (
              <Alert variant="danger" className="mb-3">
                <strong>Error:</strong> {error}
              </Alert>
            )}

            {/* Input Section */}
            {selectedModel && (
              <InputSection
                selectedModel={selectedModel}
                needsSecondInput={needsSecondInput}
                expressionInput1={expressionInput1}
                expressionInput2={expressionInput2}
                setExpressionInput1={setExpressionInput1}
                setExpressionInput2={setExpressionInput2}
                onConvert={handleConversion}
              />
            )}

            {/* Output Section */}
            {convertedOutput && (
              <OutputSection output={convertedOutput} />
            )}

            {/* Empty State */}
            {!selectedModel && (
              <div className="empty-state text-center">
                <div className="empty-icon">🧮</div>
                <p className="empty-text">Select a conversion type to get started</p>
              </div>
            )}
          </Col>

          {/* Right Ad Space */}
          <Col lg={3} xl={4} className="d-none d-lg-block ad-space-right">
            {/* Your ads can go here */}
          </Col>
        </Row>
      </Container>
    </div>
  );
}

export default App;