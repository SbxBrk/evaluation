
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
function f1(a2, a3, a4) {
FuzzerInjectionPoint(2);
    function F5(a7, a8, a9, a10) {
FuzzerInjectionPoint(3);
        if (!new.target) { throw 'must be called with new'; }
FuzzerInjectionPoint(4);
    }
FuzzerInjectionPoint(5);
    function f11(a12, a13, a14) {
FuzzerInjectionPoint(6);
        return a2;
FuzzerInjectionPoint(7);
    }
FuzzerInjectionPoint(8);
    eval();
FuzzerInjectionPoint(9);
    let v17 = -4294967296;
FuzzerInjectionPoint(10);
    v17++;
FuzzerInjectionPoint(11);
    const v20 = [-469902281,-4096,129,-1326,-39103];
FuzzerInjectionPoint(12);
    this < 255;
FuzzerInjectionPoint(13);
    v20[8];
FuzzerInjectionPoint(14);
    `source${v17}isExtensible${eval}number`;
FuzzerInjectionPoint(15);
    return f1;
FuzzerInjectionPoint(16);
}
FuzzerInjectionPoint(17);
f1(255, f1, 255);
FuzzerInjectionPoint(18);
const v25 = f1();
FuzzerInjectionPoint(19);
%OptimizeFunctionOnNextCall(v25);
FuzzerInjectionPoint(20);
v25();
FuzzerInjectionPoint(21);