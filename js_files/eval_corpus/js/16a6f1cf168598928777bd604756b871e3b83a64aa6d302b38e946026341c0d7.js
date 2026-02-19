
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
let v2 = undefined;
FuzzerInjectionPoint(2);
v2 = { ..."1FhY" };
FuzzerInjectionPoint(3);
function f4() {
FuzzerInjectionPoint(4);
    const v6 = new ArrayBuffer(ArrayBuffer, ArrayBuffer);
FuzzerInjectionPoint(5);
    const v8 = new DataView(v6);
FuzzerInjectionPoint(6);
    function f9(a10, a11, a12) {
FuzzerInjectionPoint(7);
        const v14 = ({ value: v8 }).value;
FuzzerInjectionPoint(8);
        let v15;
FuzzerInjectionPoint(9);
        try { v15 = v14.getFloat64(); } catch (e) {}
FuzzerInjectionPoint(10);
        return v15;
FuzzerInjectionPoint(11);
    }
FuzzerInjectionPoint(12);
    f9();
FuzzerInjectionPoint(13);
    f9();
FuzzerInjectionPoint(14);
    return f9;
FuzzerInjectionPoint(15);
}
FuzzerInjectionPoint(16);
f4();
FuzzerInjectionPoint(17);
f4();
FuzzerInjectionPoint(18);
%OptimizeMaglevOnNextCall(f4);
FuzzerInjectionPoint(19);
f4();
FuzzerInjectionPoint(20);