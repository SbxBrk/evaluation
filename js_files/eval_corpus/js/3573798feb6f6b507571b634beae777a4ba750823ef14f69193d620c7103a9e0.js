
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
let v1 = 7;
FuzzerInjectionPoint(2);
v1--;
FuzzerInjectionPoint(3);
const v3 = new Uint16Array(v1);
FuzzerInjectionPoint(4);
class C5 {

}
FuzzerInjectionPoint(6);
const v6 = new C5();
FuzzerInjectionPoint(7);
function f7() {
FuzzerInjectionPoint(8);
    return v1;
FuzzerInjectionPoint(9);
}
FuzzerInjectionPoint(10);
v6.constructor = f7;
FuzzerInjectionPoint(11);
function f8() {
FuzzerInjectionPoint(12);
    function f9(a10) {
FuzzerInjectionPoint(13);
        v6.__proto__ = {};
FuzzerInjectionPoint(14);
        return f9;
FuzzerInjectionPoint(15);
    }
FuzzerInjectionPoint(16);
    v3.map(f9);
FuzzerInjectionPoint(17);
    for (let [v13] of "byteLength") {
FuzzerInjectionPoint(18);
        f9();
FuzzerInjectionPoint(19);
    }
FuzzerInjectionPoint(20);
    f9.e = C5;
FuzzerInjectionPoint(21);
    return "byteLength";
FuzzerInjectionPoint(22);
}
FuzzerInjectionPoint(23);
f8();
FuzzerInjectionPoint(24);
f8();
FuzzerInjectionPoint(25);
%OptimizeMaglevOnNextCall(f8);
FuzzerInjectionPoint(26);
f8();