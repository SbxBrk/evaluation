
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
function F1() {
FuzzerInjectionPoint(2);
    if (!new.target) { throw 'must be called with new'; }
FuzzerInjectionPoint(3);
}
FuzzerInjectionPoint(4);
class C3 extends F1 {

    static toString(a5, a6) {
FuzzerInjectionPoint(6);
    }

}
FuzzerInjectionPoint(8);
const v7 = [1024];
FuzzerInjectionPoint(9);
function f8() {
FuzzerInjectionPoint(10);
    const v9 = [4,-61572,9,1957989437,1073741824,128,-2];
FuzzerInjectionPoint(11);
    v9[0];
FuzzerInjectionPoint(12);
    v9.constructor = f8;
FuzzerInjectionPoint(13);
    for (let v11 = 0; v11 < 5; v11++) {
FuzzerInjectionPoint(14);
        v11 + v11;
FuzzerInjectionPoint(15);
        v11 - v11;
FuzzerInjectionPoint(16);
        v9.push(v7);
FuzzerInjectionPoint(17);
    }
FuzzerInjectionPoint(18);
    Symbol ?? Symbol;
FuzzerInjectionPoint(19);
}
FuzzerInjectionPoint(20);
f8();
FuzzerInjectionPoint(21);
f8();
FuzzerInjectionPoint(22);
%OptimizeMaglevOnNextCall(f8);
FuzzerInjectionPoint(23);
f8();