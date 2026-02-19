
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
function f0() {
FuzzerInjectionPoint(2);
    function f1(a2) {
FuzzerInjectionPoint(3);
    }
FuzzerInjectionPoint(4);
    const v3 = {};
FuzzerInjectionPoint(5);
}
FuzzerInjectionPoint(6);
function f4(a5, a6, a7, a8) {
FuzzerInjectionPoint(7);
}
FuzzerInjectionPoint(8);
class C9 {

}
FuzzerInjectionPoint(10);
const v10 = [-865879.4747004735];
FuzzerInjectionPoint(11);
function f11() {
FuzzerInjectionPoint(12);
    for (let v12 = 0; v12 < 5; v12++) {
FuzzerInjectionPoint(13);
        const v13 = v12 - v12;
FuzzerInjectionPoint(14);
        const v14 = v10.__proto__;
FuzzerInjectionPoint(15);
        let v15;
FuzzerInjectionPoint(16);
        try { v15 = v14.toReversed(); } catch (e) {}
FuzzerInjectionPoint(17);
        try { v15.forEach(v13); } catch (e) {}
FuzzerInjectionPoint(18);
    }
FuzzerInjectionPoint(19);
}
FuzzerInjectionPoint(20);
f11();
FuzzerInjectionPoint(21);
f11();
FuzzerInjectionPoint(22);
%OptimizeMaglevOnNextCall(f11);
FuzzerInjectionPoint(23);
class C19 {

}
FuzzerInjectionPoint(25);
f11();