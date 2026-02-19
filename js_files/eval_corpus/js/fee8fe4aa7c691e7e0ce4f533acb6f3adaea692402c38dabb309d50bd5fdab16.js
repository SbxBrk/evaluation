
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
let v0 = [-9303.442489312845,8.886553581801008e+307];
FuzzerInjectionPoint(2);
function f1() {
FuzzerInjectionPoint(3);
    let v2 = -4294967295;
FuzzerInjectionPoint(4);
    ({"d":v2,"g":v2,"length":v0,...v0} = []);
FuzzerInjectionPoint(5);
    function f4(a5) {
FuzzerInjectionPoint(6);
        return v2;
FuzzerInjectionPoint(7);
    }
FuzzerInjectionPoint(8);
    return f1;
FuzzerInjectionPoint(9);
}
FuzzerInjectionPoint(10);
f1();
FuzzerInjectionPoint(11);
f1();
FuzzerInjectionPoint(12);
%OptimizeMaglevOnNextCall(f1);
FuzzerInjectionPoint(13);
f1();
FuzzerInjectionPoint(14);