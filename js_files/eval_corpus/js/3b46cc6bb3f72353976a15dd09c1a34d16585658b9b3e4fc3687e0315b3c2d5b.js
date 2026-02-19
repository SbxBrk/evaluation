
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
let v0 = 6;
FuzzerInjectionPoint(2);
function f2(a3) {
FuzzerInjectionPoint(3);
    function f4() {
FuzzerInjectionPoint(4);
        return BigUint64Array;
FuzzerInjectionPoint(5);
    }
FuzzerInjectionPoint(6);
    let v5;
FuzzerInjectionPoint(7);
    try { v5 = new f4(); } catch (e) {}
FuzzerInjectionPoint(8);
    new v5();
FuzzerInjectionPoint(9);
    class C7 {

    }
FuzzerInjectionPoint(11);
    C7[4281790844] = C7;
FuzzerInjectionPoint(12);
    new C7();
FuzzerInjectionPoint(13);
    do {
FuzzerInjectionPoint(14);
        v0++;
FuzzerInjectionPoint(15);
    } while (v0 < 5)
FuzzerInjectionPoint(16);
    return f2;
FuzzerInjectionPoint(17);
}
FuzzerInjectionPoint(18);
f2();
FuzzerInjectionPoint(19);
f2();
FuzzerInjectionPoint(20);
%OptimizeFunctionOnNextCall(f2);
FuzzerInjectionPoint(21);
f2(f2);