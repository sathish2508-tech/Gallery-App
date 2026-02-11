// Write your code here.
import './index.css'

const ThumbnailItem = props => {
  const {imageDetails, isActive, setActiveImage} = props
  const {id, thumbnailUrl, thumbnailAltText} = imageDetails

  const onClickTumbnail = () => {
    setActiveImage(id)
  }

  const thumbnailClassName = isActive
    ? 'tumbnail-Image active'
    : 'tumbnail-Image'
  return (
    <li className="tumbnail-item">
      <button
        type="button"
        className="tumbnail-button"
        onClick={onClickTumbnail}
      >
        <img
          src={thumbnailUrl}
          alt={thumbnailAltText}
          className={thumbnailClassName}
        />
      </button>
    </li>
  )
}
export default ThumbnailItem
