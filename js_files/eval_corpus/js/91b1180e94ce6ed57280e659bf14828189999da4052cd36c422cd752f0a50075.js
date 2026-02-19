
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
let v0 = [-2147483647,-55985,10,2143885515,9007199254740990,536870887,1073741824,4096];
FuzzerInjectionPoint(2);
let v1 = [1000,929041641,-77513635,-1024,9327,10000,6,-256];
FuzzerInjectionPoint(3);
function f2() {
FuzzerInjectionPoint(4);
    let v3 = [536870912,4];
FuzzerInjectionPoint(5);
    for (let i6 = 0, i7 = 10;

        (() => {
FuzzerInjectionPoint(7);
            try {
FuzzerInjectionPoint(8);
            } catch(e8) {
FuzzerInjectionPoint(9);
            }
FuzzerInjectionPoint(10);
            return i6;
FuzzerInjectionPoint(11);
        })();

        ) {
FuzzerInjectionPoint(13);
        [v3,v0,v1] = v1;
FuzzerInjectionPoint(14);
    }
FuzzerInjectionPoint(15);
    return eval(v3);
FuzzerInjectionPoint(16);
}
FuzzerInjectionPoint(17);
f2();
FuzzerInjectionPoint(18);
f2();
FuzzerInjectionPoint(19);
%OptimizeMaglevOnNextCall(f2);
FuzzerInjectionPoint(20);
f2();