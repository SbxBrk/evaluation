
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
function f2() {
FuzzerInjectionPoint(2);
    const v10 = {

        p(a4, a5) {
FuzzerInjectionPoint(4);
            ([4,-61572,9,1957989437,1073741824,128,-2]).keys();
FuzzerInjectionPoint(5);
            constructor.bind(constructor);
FuzzerInjectionPoint(6);
            return a5;
FuzzerInjectionPoint(7);
        },

    };
FuzzerInjectionPoint(9);
    v10.p();
FuzzerInjectionPoint(10);
    "function" ** 127;
FuzzerInjectionPoint(11);
    return f2;
FuzzerInjectionPoint(12);
}
FuzzerInjectionPoint(13);
const v14 = f2();
FuzzerInjectionPoint(14);
const v15 = f2();
FuzzerInjectionPoint(15);
function f16() {
FuzzerInjectionPoint(16);
    return v15;
FuzzerInjectionPoint(17);
}
FuzzerInjectionPoint(18);
class C17 extends f16 {

}
FuzzerInjectionPoint(20);
const v18 = /\u{12345}\u{23456}/dvi;
FuzzerInjectionPoint(21);
function f19(a20, a21) {
FuzzerInjectionPoint(22);
    %OptimizeFunctionOnNextCall(v14);
FuzzerInjectionPoint(23);
    v14();
FuzzerInjectionPoint(24);
}
FuzzerInjectionPoint(25);
v18.toString = f19;
FuzzerInjectionPoint(26);
class C23 extends Set {

    [v18] = v18;

}