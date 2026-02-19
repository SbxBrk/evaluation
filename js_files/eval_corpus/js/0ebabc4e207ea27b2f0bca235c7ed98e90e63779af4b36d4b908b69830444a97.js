
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
class C1 {

    static 127;

}
FuzzerInjectionPoint(4);
class C3 extends C1 {

}
FuzzerInjectionPoint(6);
new C3(C1);
FuzzerInjectionPoint(7);
function f6() {
FuzzerInjectionPoint(8);
    const v7 = [4,-61572,9,1957989437,1073741824,128,-2];
FuzzerInjectionPoint(9);
    for (let v8 = 0; v8 < 5; v8++) {
FuzzerInjectionPoint(10);
        v7[v8];
FuzzerInjectionPoint(11);
    }
FuzzerInjectionPoint(12);
    function f11(a12) {
FuzzerInjectionPoint(13);
        new ArrayBuffer();
FuzzerInjectionPoint(14);
        function F15(a17, a18, a19, a20) {
FuzzerInjectionPoint(15);
            if (!new.target) { throw 'must be called with new'; }
FuzzerInjectionPoint(16);
        }
FuzzerInjectionPoint(17);
        function F21(a23) {
FuzzerInjectionPoint(18);
            if (!new.target) { throw 'must be called with new'; }
FuzzerInjectionPoint(19);
        }
FuzzerInjectionPoint(20);
        const v26 = new Uint8ClampedArray(4096);
FuzzerInjectionPoint(21);
        const v27 = new Float32Array(F21, ...v26, 4096);
FuzzerInjectionPoint(22);
        function F28(a30, a31, a32) {
FuzzerInjectionPoint(23);
            if (!new.target) { throw 'must be called with new'; }
FuzzerInjectionPoint(24);
            this.propertyIsEnumerable(F15, v27);
FuzzerInjectionPoint(25);
        }
FuzzerInjectionPoint(26);
        const v36 = {

            set b(a35) {
FuzzerInjectionPoint(28);
                super[a35] = this;
FuzzerInjectionPoint(29);
                Uint8ClampedArray.c = a12;
FuzzerInjectionPoint(30);
            },

        };
FuzzerInjectionPoint(32);
        return -4294967295;
FuzzerInjectionPoint(33);
    }
FuzzerInjectionPoint(34);
    f11();
FuzzerInjectionPoint(35);
}
FuzzerInjectionPoint(36);
%OptimizeMaglevOnNextCall(f6);
FuzzerInjectionPoint(37);
f6();