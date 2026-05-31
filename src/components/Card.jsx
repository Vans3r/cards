import { Card, CardImg, CardBody, Button } from 'react-bootstrap';
import './Card.css'

const FlexibleCard = ({
  imageSrc,
  imageAlt = 'Card image',
  title,
  text,
  buttonText,
  buttonVariant = 'primary',
  onClickButton,
  className = '',
  children
}) => {
  return (
    <Card className={`mb-3 ${className}`}>
      {imageSrc && (
        <CardImg src={imageSrc} alt={imageAlt} />
      )}
      {(title || text || buttonText || children) && (
        <CardBody>
          {title && <h5 className="card-title">{title}</h5>}
          {text && <p className="card-text">{text}</p>}
          {buttonText && (
            <Button
              variant={buttonVariant}
              onClick={onClickButton}
            >
              {buttonText}
            </Button>
          )}
          {children}
        </CardBody>
      )}
    </Card>
  );
};

export default FlexibleCard;
