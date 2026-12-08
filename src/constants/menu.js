const menu_items = [
	{
		key: 'dashboard',
		label: 'Dashboard',
		url: '/dashboard',
		icon: 'ri-home-4-line',
	},
	{
		key: 'menus',
		label: 'Manage Menu',
		url: '/',
		icon: 'ri-menu-add-line',
		children: [
			{
				key: 'all-menu',
				label: 'All Menu',
				url: '/dashboard/menu',
				icon: 'ri-donut-chart-line',
			},
			{
				key: 'add-menu',
				label: 'Add new menu',
				url: '/dashboard/menu/add-menu',
				icon: 'ri-donut-chart-line',
			}
		]
	},
	{
		key: 'categories',
		label: 'Categories',
		url: '/',
		icon: 'ri-folder-2-line',
		children: [
			{
				key: 'all-category',
				label: 'All category',
				url: '/dashboard/category',
				icon: 'ri-donut-chart-line',
			},
			{
				key: 'add-category',
				label: 'Add new category',
				url: '/dashboard/category/add-category',
				icon: 'ri-donut-chart-line',
			}
		]
	},
	{
		key: 'inquiries',
		label: 'Product Inquiries',
		url: '/dashboard/inquiries',
		icon: 'ri-question-answer-line',
	}
];

export default menu_items;