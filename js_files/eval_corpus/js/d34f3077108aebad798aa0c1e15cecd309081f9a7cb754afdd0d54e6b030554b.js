
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
class C1 {

    constructor(a3, a4) {
FuzzerInjectionPoint(3);
        function F5(a7, a8, a9) {
FuzzerInjectionPoint(4);
            if (!new.target) { throw 'must be called with new'; }
FuzzerInjectionPoint(5);
            const v10 = this.constructor;
FuzzerInjectionPoint(6);
            try { new v10(); } catch (e) {}
FuzzerInjectionPoint(7);
            this.c = a4;
FuzzerInjectionPoint(8);
        }
FuzzerInjectionPoint(9);
        new F5();

        new F5();
FuzzerInjectionPoint(11);
        new F5(F5, "bigint");

    }

}
FuzzerInjectionPoint(14);
new C1();

new C1();
FuzzerInjectionPoint(16);
function f17() {
FuzzerInjectionPoint(17);
    let v18 = [4,-61572,9,1957989437,1073741824,128,-2];
FuzzerInjectionPoint(18);
    for (let v19 = 0; v19 < 5; v19++) {
FuzzerInjectionPoint(19);
        const v20 = v19 & v19;
FuzzerInjectionPoint(20);
        v20 * v20;

        const v22 = v18--;
FuzzerInjectionPoint(22);
        v22 + v22;
FuzzerInjectionPoint(23);
        const v24 = v18 != v18;
FuzzerInjectionPoint(24);
        v24 || v24;
FuzzerInjectionPoint(25);
    }
FuzzerInjectionPoint(26);
}
FuzzerInjectionPoint(27);
f17();

f17();
FuzzerInjectionPoint(29);
%OptimizeMaglevOnNextCall(f17);
FuzzerInjectionPoint(30);
f17();