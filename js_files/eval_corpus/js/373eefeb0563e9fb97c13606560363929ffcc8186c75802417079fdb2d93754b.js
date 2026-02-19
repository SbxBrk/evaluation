
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
let v1 = "e";
FuzzerInjectionPoint(2);
class C2 {

    static #p(a4) {
FuzzerInjectionPoint(4);
        v1 = a4;
FuzzerInjectionPoint(5);
    }

    e = "c";

}
FuzzerInjectionPoint(8);
new C2();
FuzzerInjectionPoint(9);
new C2();
FuzzerInjectionPoint(10);
function f8() {
FuzzerInjectionPoint(11);
    const v12 = new Uint32Array(9);
FuzzerInjectionPoint(12);
    function f13() {
FuzzerInjectionPoint(13);
        const v14 = [4,-61572,9,1957989437,1073741824,128,-2];
FuzzerInjectionPoint(14);
        for (let i17 = 0, i18 = 10; i18; i18--) {
FuzzerInjectionPoint(15);
        }
FuzzerInjectionPoint(16);
        for (let v24 = 0; v24 < 5; v24++) {
FuzzerInjectionPoint(17);
            v12[v14[v24]];
FuzzerInjectionPoint(18);
            break;
FuzzerInjectionPoint(19);
        }
FuzzerInjectionPoint(20);
        return 9;
FuzzerInjectionPoint(21);
    }
FuzzerInjectionPoint(22);
    f13.call();
FuzzerInjectionPoint(23);
    f13();
FuzzerInjectionPoint(24);
    %OptimizeMaglevOnNextCall(f13);
FuzzerInjectionPoint(25);
    f13();
FuzzerInjectionPoint(26);
    return f8;
FuzzerInjectionPoint(27);
}
FuzzerInjectionPoint(28);
const v30 = f8();
FuzzerInjectionPoint(29);
f8();
FuzzerInjectionPoint(30);
function f33(a34, a35) {
FuzzerInjectionPoint(31);
    v30();
FuzzerInjectionPoint(32);
}
FuzzerInjectionPoint(33);
class C37 extends Set {

}