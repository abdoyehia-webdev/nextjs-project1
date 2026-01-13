"use client";

import { useRef, useState } from "react";
import classes from "./image-picker.module.css";
import Image from "next/image";

export default function ImagePicker({ label, name }) {
  const imageInput = useRef();
  const [pickedImage, setPickedImage] = useState("");

  function handlePickedImage(e) {
    const file = e.target.files[0];

    if (!file) {
      setPickedImage(null);
      return;
    }
    const fileReader = new FileReader();
    fileReader.readAsDataURL(file);
    fileReader.onload = (e) => {
      setPickedImage(e.target.result);
    };
  }

  function handleInputClick() {
    imageInput.current.click();
  }
  return (
    <>
      <div className={classes.picker}>
        <label htmlFor={name}>{label}</label>
        <div className={classes.controls}>
          <div className={classes.preview}>
            {pickedImage ? <Image src={pickedImage} alt="picked image" fill /> : <p>no image yet</p>}
          </div>
          <input
            type="file"
            className={classes.input}
            id={name}
            onChange={handlePickedImage}
            accept="image/png, image/jpeg"
            name={name}
            ref={imageInput}
            required
          />

          <button className={classes.button} type="button" onClick={handleInputClick}>
            Pick an image
          </button>
        </div>
      </div>
    </>
  );
}
