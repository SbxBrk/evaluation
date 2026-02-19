
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
function f0() {
FuzzerInjectionPoint(2);
}
FuzzerInjectionPoint(3);
class C1 extends f0 {

}
FuzzerInjectionPoint(5);
new C1();
FuzzerInjectionPoint(6);
new C1();
FuzzerInjectionPoint(7);
let v5 = undefined;
FuzzerInjectionPoint(8);
function f6(a7, a8, a9) {
FuzzerInjectionPoint(9);
    a7 <= a7;
FuzzerInjectionPoint(10);
    [4096,13,1024,129,1199911847,10,-11,9];
FuzzerInjectionPoint(11);
}
FuzzerInjectionPoint(12);
function f12() {
FuzzerInjectionPoint(13);
    const v13 = [4,-61572,9,1957989437,1073741824,128,-2];
FuzzerInjectionPoint(14);
    for (let v14 = 0; v14 < 5; v14++) {
FuzzerInjectionPoint(15);
    }
FuzzerInjectionPoint(16);
    let v15 = -4294967295;
FuzzerInjectionPoint(17);
    function f17(a18, a19) {
FuzzerInjectionPoint(18);
        a18[Symbol] = Date;
FuzzerInjectionPoint(19);
    }
FuzzerInjectionPoint(20);
    class C21 {

        constructor(a23, a24) {
FuzzerInjectionPoint(22);
            f17(this);
FuzzerInjectionPoint(23);
        }

    }
FuzzerInjectionPoint(25);
    [v5,v15] = v13;
FuzzerInjectionPoint(26);
    for (let v26 = 0; v26 < 25; v26++) {
FuzzerInjectionPoint(27);
        f6("setSeconds");
FuzzerInjectionPoint(28);
    }
FuzzerInjectionPoint(29);
    Symbol.dispose;
FuzzerInjectionPoint(30);
}
FuzzerInjectionPoint(31);
f12();
FuzzerInjectionPoint(32);
f12();
FuzzerInjectionPoint(33);
%OptimizeMaglevOnNextCall(f12);
FuzzerInjectionPoint(34);
f12();