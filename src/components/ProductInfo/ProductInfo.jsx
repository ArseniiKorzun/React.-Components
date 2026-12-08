import { Component } from 'react'

class ProductInfo extends Component {
  componentDidMount() {
    console.log(`ProductInfo: змонтовано, товар "${this.props.name}"`)
  }

  componentDidUpdate(prevProps) {
    if (prevProps.name !== this.props.name) {
      console.log(`ProductInfo: попередній товар "${prevProps.name}", новий товар "${this.props.name}"`)
    }
  }

  componentWillUnmount() {
    console.log(`ProductInfo: розмонтовано, товар "${this.props.name}"`)
  }

  render() {
    return <p>Обраний товар: <strong>{this.props.name}</strong></p>
  }
}

export default ProductInfo
