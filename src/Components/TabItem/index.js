import './index.css'

const TabItem = props => {
  const {tabObject, activeTab, onTabChange} = props
  const {tabId, displayText} = tabObject
  const selectedTab = activeTab === tabId && 'selected-tab'
  const onTabClick = () => {
    onTabChange(tabId)
  }

  return (
    <li>
      <button
        onClick={onTabClick}
        type="button"
        className={`tab-text ${selectedTab}`}
      >
        {displayText}
      </button>
    </li>
  )
}

export default TabItem
