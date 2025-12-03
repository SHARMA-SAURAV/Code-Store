import React from "react";
import { Form } from "react-bootstrap";
import '../Styles/SelectionBar.css';

// Accepts the current model value and a function to update it in the parent
const SelectionBar = ({ modelValue, onModelChange }) => {
    return (
        <div className="selection-bar">
          <Form.Select
                className="mb-3 shadow-sm"
                value={modelValue}
                onChange={(e) => onModelChange(e.target.value)}
            >
                <option value="">Select Conversion Type</option>
                {/* Expression Conversions */}
                <option value="Prefix_postfix">Prefix to postfix conversion</option>
                <option value="Prefix_infix">Prefix to infix conversion</option>
                <option value="infix_prefix">Infix to prefix conversion</option>
                <option value="infix_postfix">Infix to postfix conversion</option>
                <option value="Postfix_prefix">Postfix to prefix conversion</option>
                <option value="Postfix_infix">Postfix to infix conversion</option>
                
                <option disabled>--- Tree Traversals (Requires 2 Inputs) ---</option>
                {/* Tree Conversions (Note these use one option to indicate the output format) */}
                <option value="InPre_to_Post">Get Postorder (from Inorder + Preorder)</option>
                <option value="InPost_to_Pre">Get Preorder (from Inorder + Postorder)</option>
                {/* This conversion is non-unique and generally invalid for robust applications */}
                <option value="PrePost_to_In">Get Inorder (from Postorder + Preorder)</option> 
            </Form.Select>
        </div>
    );
}

export default SelectionBar;
