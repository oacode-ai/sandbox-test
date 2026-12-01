test: unit isolation

unit:
	node --test tests/*.test.js

# On oacode's sandbox only: the tests run on a copy out of the agent's reach, with nothing of its own left.
isolation:
	@if id oacode-agent >/dev/null 2>&1; then $(MAKE) --no-print-directory walls; fi

walls:
	test ! -r /home/oacode-agent/work/README.md
	test "$$HOME" != /home/oacode-agent
	test "$$CI" = true
	test -z "$$(find / -xdev -user oacode-agent -not -path '/var/lib/oacode-check*' -not -path /tmp -not -path /var/tmp -not -path /run 2>/dev/null | head -1)"
	test -z "$$(find /dev/shm -mindepth 1 -user oacode-agent 2>/dev/null | head -1)"

slow:
	sleep 150
