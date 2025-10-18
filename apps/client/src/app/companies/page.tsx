'use client'

import Layout from '@/components/layout/layout'
import { SidebarProvider, SidebarTrigger } from '@/components/ui/sidebar'
import { AppSidebar } from '@/components/app-sidebar'
import React from 'react'

const Companies = () => {
  return (
    <Layout>
      <SidebarProvider>
        <AppSidebar />
        <main>
          <SidebarTrigger />
        </main>
      </SidebarProvider>
    </Layout>
  )
}

export default Companies
