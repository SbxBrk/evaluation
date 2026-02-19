
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
const v4 = [-5.0,1.258608627440243e+308,1000.0,-633.7865656586104,0.8736029730996737,-1.5682883909614458e+308,0.19349254048427067,-4.0];
FuzzerInjectionPoint(2);
let v5;
FuzzerInjectionPoint(3);
try { v5 = v4.findLastIndex(); } catch (e) {}
FuzzerInjectionPoint(4);
const v6 = v5 ?? v5;
FuzzerInjectionPoint(5);
function f7() {
FuzzerInjectionPoint(6);
    const v8 = [536870912,4];
FuzzerInjectionPoint(7);
    try { v8.reduce(v5, 8); } catch (e) {}
FuzzerInjectionPoint(8);
    for (let [i13, i14] = (() => {
FuzzerInjectionPoint(9);
            0 || v6;
FuzzerInjectionPoint(10);
            return [0, 10];
FuzzerInjectionPoint(11);
        })();

        i13 / 129, 8 >>> i13, i13;

        ) {
FuzzerInjectionPoint(14);
    }
FuzzerInjectionPoint(15);
}
FuzzerInjectionPoint(16);
f7();
FuzzerInjectionPoint(17);
f7();
FuzzerInjectionPoint(18);
%OptimizeMaglevOnNextCall(f7);
FuzzerInjectionPoint(19);
f7();