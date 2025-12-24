import './index.css'

const ImageItem = props => {
  const {imageObject, onImage} = props
  const {thumbnailUrl, id} = imageObject

  const onImageClick = () => {
    onImage(id)
  }
  return (
    <li className="thumbnail-list-item">
      <button type="button" className="img-button">
        <img
          onClick={onImageClick}
          className="thumbnail-image"
          src={thumbnailUrl}
          alt="thumbnail"
        />
      </button>
    </li>
  )
}
export default ImageItem
