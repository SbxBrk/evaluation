
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
const v2 = new Uint32Array(129);
FuzzerInjectionPoint(2);
function f3(a4) {
FuzzerInjectionPoint(3);
    const v6 = v2[3.0];
FuzzerInjectionPoint(4);
    const v7 = [-5.0,1.258608627440243e+308,1000.0,-633.7865656586104,0.8736029730996737,-1.5682883909614458e+308,0.19349254048427067,-4.0];
FuzzerInjectionPoint(5);
    for (let [i10, i11] = (() => {
FuzzerInjectionPoint(6);
            0 || v7;
FuzzerInjectionPoint(7);
            return [0, v6];
FuzzerInjectionPoint(8);
        })();

        i10;

        ) {
FuzzerInjectionPoint(11);
    }
FuzzerInjectionPoint(12);
    return f3;
FuzzerInjectionPoint(13);
}
FuzzerInjectionPoint(14);
f3();
FuzzerInjectionPoint(15);
const v17 = f3();
FuzzerInjectionPoint(16);
%OptimizeFunctionOnNextCall(f3);
FuzzerInjectionPoint(17);
f3(v17);