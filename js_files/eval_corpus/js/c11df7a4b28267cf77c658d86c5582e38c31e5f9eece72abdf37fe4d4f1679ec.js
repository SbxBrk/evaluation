
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
function f0() {

}

%OptimizeMaglevOnNextCall(f0);

let v1 = [-2147483647,-55985,10,2143885515,9007199254740990,536870887,1073741824,4096];

const v2 = v1.slice;

try { v2(); } catch (e) {}

let v4 = [1000,929041641,-77513635,-1024,9327,10000,6,-256];

let v5 = [536870912,4];

for (let i8 = 0, i9 = 10;

    (() => {

        try {

        } catch(e10) {

        }

        return i8;

    })();

    ) {

    [v5,v1,v4] = v4;

}

function f15() {

}

function f17(a18) {

    this.console;

    return this;

}

const v22 = f17(v1)?.SuppressedError;

const t25 = v22.constructor;

t25(f15);

Uint8ClampedArray.message = Uint8ClampedArray;

f17(v22).testRunner.quit();