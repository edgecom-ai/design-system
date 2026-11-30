import { Button } from '@/components/ui/button'
import { Tooltip, TooltipContent, TooltipTrigger } from '@/components/ui/tooltip'

const TooltipErrorDemo = () => {
  return (
    <Tooltip>
      <TooltipTrigger
        render={
          <Button variant='outline' size='sm'>
            Error
          </Button>
        }
      />
      <TooltipContent className='bg-destructive text-destructive-foreground *:last:bg-inherit'>
        <p>Meter offline since 09:42</p>
      </TooltipContent>
    </Tooltip>
  )
}

export default TooltipErrorDemo
