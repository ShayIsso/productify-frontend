import { Button } from '@mui/material'
import SearchOffIcon from '@mui/icons-material/SearchOff'
import { Link } from 'react-router-dom'

export function EmptyState({ title = 'No products found', subtitle = 'Try adjusting your filters or add a product.', onClear }) {
  return (
    <section className="empty-state">
      <SearchOffIcon className="icon" />
      <h3>{title}</h3>
      <p>{subtitle}</p>
      <div className="actions">
        {onClear && (
          <Button onClick={onClear} variant="outlined">Clear filters</Button>
        )}
        <Button component={Link} to="/product/edit" variant="contained" color="success">
          Add Product
        </Button>
      </div>
    </section>
  )
}
