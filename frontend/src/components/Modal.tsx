import * as React from "react";
import Box from "@mui/material/Box";
import Button from "@mui/material/Button";
import Modal from "@mui/material/Modal";

const style = {
  position: "absolute",
  top: "50%",
  left: "50%",
  height: "50em",
  width: "50em",
  transform: "translate(-50%, -50%)",
  bgcolor: "background.paper",
  border: "2px solid #000",
  boxShadow: 24,
  display:"flex",
  p: 4,
};

interface BasicModalProps {
  handleOpen: () => void;
  handleClose: () => void;
  open: boolean;
  children: React.ReactNode;
}

export const BasicModal: React.FC<BasicModalProps> = ({
  handleClose,
  handleOpen,
  open,
  children,
}) => {
  return (
    <div>
      <Button onClick={handleOpen}>Open modal</Button>
      <Modal
        open={open}
        onClose={handleClose}
        aria-labelledby="modal-modal-title"
        aria-describedby="modal-modal-description"
      >
        <Box sx={style}>
          {children}
        </Box>
      </Modal>
    </div>
  );
};
