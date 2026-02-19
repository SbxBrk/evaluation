
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
const v1 = [-1.7140233819395463e+308,-0.0,1000000000.0,1e-15,709.1952184382728,0.8187481527491431,-5.0,76.76883928632537];
FuzzerInjectionPoint(2);
const v2 = v1.unshift(-703734505n);
FuzzerInjectionPoint(3);
function F3(a5, a6, a7, a8) {
FuzzerInjectionPoint(4);
    if (!new.target) { throw 'must be called with new'; }
FuzzerInjectionPoint(5);
    function f9(a10, a11) {
FuzzerInjectionPoint(6);
        let v13 = Math.sqrt(v2);
FuzzerInjectionPoint(7);
        v13++;
FuzzerInjectionPoint(8);
        return a10;
FuzzerInjectionPoint(9);
    }
FuzzerInjectionPoint(10);
    f9();
FuzzerInjectionPoint(11);
    %OptimizeFunctionOnNextCall(f9);
FuzzerInjectionPoint(12);
}
FuzzerInjectionPoint(13);
const v16 = new F3(-703734505n, v1, v2, -703734505n);
FuzzerInjectionPoint(14);
const v17 = new F3(v2, v16, v16, v16);
FuzzerInjectionPoint(15);
new F3(v17, v16, F3, v1);
FuzzerInjectionPoint(16);