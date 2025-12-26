# Sungat Platform - Node Version Setup

This project requires **Node.js 18.x**.

## Quick Setup

### Using NVM (Recommended)

If you have [nvm](https://github.com/nvm-sh/nvm) installed:

```bash
# Install and use Node 18
nvm install 18
nvm use 18

# Or simply use (will read from .nvmrc)
nvm use
```

### Automatic Version Switching

To automatically switch to the correct Node version when entering this directory, add this to your `~/.zshrc`:

```bash
# Auto-switch Node version based on .nvmrc
autoload -U add-zsh-hook
load-nvmrc() {
  local node_version="$(nvm version)"
  local nvmrc_path="$(nvm_find_nvmrc)"

  if [ -n "$nvmrc_path" ]; then
    local nvmrc_node_version=$(nvm version "$(cat "${nvmrc_path}")")

    if [ "$nvmrc_node_version" = "N/A" ]; then
      nvm install
    elif [ "$nvmrc_node_version" != "$node_version" ]; then
      nvm use
    fi
  elif [ "$node_version" != "$(nvm version default)" ]; then
    echo "Reverting to nvm default version"
    nvm use default
  fi
}
add-zsh-hook chpwd load-nvmrc
load-nvmrc
```

## Verify Your Setup

```bash
node --version  # Should show v18.x.x
npm --version   # Should show v10.x.x
```

## VS Code Integration

The project includes:

- `.nvmrc` file specifying Node 18
- `package.json` with `engines` field requiring Node 18

VS Code will respect these settings when you have the appropriate extensions installed.
