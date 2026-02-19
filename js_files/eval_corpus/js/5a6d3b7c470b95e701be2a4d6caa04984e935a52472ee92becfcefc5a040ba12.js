
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
let v0 = 809;
FuzzerInjectionPoint(2);
v0--;
FuzzerInjectionPoint(3);
const v3 = new Uint8Array();
FuzzerInjectionPoint(4);
function f4(a5) {
FuzzerInjectionPoint(5);
    const v6 = {};
FuzzerInjectionPoint(6);
    v6.c = v6;
FuzzerInjectionPoint(7);
    v6.h = v6;
FuzzerInjectionPoint(8);
    v6.f = v3;
FuzzerInjectionPoint(9);
    v6.c = v6;
FuzzerInjectionPoint(10);
    v6.f = v6;
FuzzerInjectionPoint(11);
    v3[v0];
FuzzerInjectionPoint(12);
    function f8() {
FuzzerInjectionPoint(13);
        return v0;
FuzzerInjectionPoint(14);
    }
FuzzerInjectionPoint(15);
    f8.name = f8;
FuzzerInjectionPoint(16);
    for (let v9 = 0; v9 < 5; v9++) {
FuzzerInjectionPoint(17);
    }
FuzzerInjectionPoint(18);
    return v3;
FuzzerInjectionPoint(19);
}
FuzzerInjectionPoint(20);
f4(f4);
FuzzerInjectionPoint(21);
f4();
FuzzerInjectionPoint(22);
%OptimizeFunctionOnNextCall(f4);
FuzzerInjectionPoint(23);
f4();
FuzzerInjectionPoint(24);