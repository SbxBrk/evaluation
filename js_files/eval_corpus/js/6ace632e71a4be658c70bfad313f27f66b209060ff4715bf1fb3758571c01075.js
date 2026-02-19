
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
function f1() {
FuzzerInjectionPoint(2);
    function f2() {
FuzzerInjectionPoint(3);
        return f2;
FuzzerInjectionPoint(4);
    }
FuzzerInjectionPoint(5);
    const v4 = new ArrayBuffer(f1, Date);
FuzzerInjectionPoint(6);
    const v6 = new DataView(v4);
FuzzerInjectionPoint(7);
    let v7;
FuzzerInjectionPoint(8);
    try { v7 = v6.setInt32(f2, Date); } catch (e) {}
FuzzerInjectionPoint(9);
    const v9 = ({}).valueOf();
FuzzerInjectionPoint(10);
    v9 ?? v9;
FuzzerInjectionPoint(11);
    return v7;
FuzzerInjectionPoint(12);
}
FuzzerInjectionPoint(13);
f1();
FuzzerInjectionPoint(14);
f1();
FuzzerInjectionPoint(15);
%OptimizeMaglevOnNextCall(f1);
FuzzerInjectionPoint(16);
f1();
FuzzerInjectionPoint(17);