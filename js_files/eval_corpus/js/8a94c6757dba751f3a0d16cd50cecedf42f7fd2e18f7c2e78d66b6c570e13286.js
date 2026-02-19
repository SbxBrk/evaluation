
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
let v0 = 5;
FuzzerInjectionPoint(2);
const v1 = {};
FuzzerInjectionPoint(3);
function f3() {
FuzzerInjectionPoint(4);
    const v5 = {};
FuzzerInjectionPoint(5);
    function f7(a8, a9, a10, a11) {
FuzzerInjectionPoint(6);
        a8 >>> a8;
FuzzerInjectionPoint(7);
        const v13 = a9?.propertyIsEnumerable;
FuzzerInjectionPoint(8);
        try { new v13(v5); } catch (e) {}
FuzzerInjectionPoint(9);
        a10 >> a10;
FuzzerInjectionPoint(10);
        a8 / a8;
FuzzerInjectionPoint(11);
        -a10;
FuzzerInjectionPoint(12);
        a9[41803] = a9;
FuzzerInjectionPoint(13);
        [-163530867,-4294967295,a9,a10];
FuzzerInjectionPoint(14);
        return -163530867;
FuzzerInjectionPoint(15);
    }
FuzzerInjectionPoint(16);
    const v19 = f7(-2.0, v1);
FuzzerInjectionPoint(17);
    const v20 = v19 >>> v19;
FuzzerInjectionPoint(18);
    v0 = v20;
FuzzerInjectionPoint(19);
    v20 != v20;
FuzzerInjectionPoint(20);
    return v1;
FuzzerInjectionPoint(21);
}
FuzzerInjectionPoint(22);
f3();
FuzzerInjectionPoint(23);
f3();
FuzzerInjectionPoint(24);
%OptimizeMaglevOnNextCall(f3);
FuzzerInjectionPoint(25);
f3();
FuzzerInjectionPoint(26);