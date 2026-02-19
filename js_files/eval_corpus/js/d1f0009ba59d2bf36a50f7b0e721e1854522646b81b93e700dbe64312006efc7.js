
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
const v0 = [-2.4208754770424212];
FuzzerInjectionPoint(2);
const v1 = [0.3288411521332846,-3.473261011015312,-1.294563980857601e+308,1000.0,3.0836465435747075e+307,830028.5523344015,-530.7598566734546,9.705608757237197e+305,0.5261197015695566,5.0];
FuzzerInjectionPoint(3);
const v2 = [892948.2892382063,1.0,3.0];
FuzzerInjectionPoint(4);
function f3(a4, a5) {
FuzzerInjectionPoint(5);
    const v9 = {

        [a5](a7) {
FuzzerInjectionPoint(7);
            a5(v1, a7, v2, this, v0, a4);
FuzzerInjectionPoint(8);
        },

    };
FuzzerInjectionPoint(10);
    return v9;
FuzzerInjectionPoint(11);
}
FuzzerInjectionPoint(12);
const v10 = f3();
FuzzerInjectionPoint(13);
f3(v10, v10);
FuzzerInjectionPoint(14);
%OptimizeMaglevOnNextCall(f3);
FuzzerInjectionPoint(15);
f3();