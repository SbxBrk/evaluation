
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
function F3(a5, a6, a7) {
FuzzerInjectionPoint(2);
    if (!new.target) { throw 'must be called with new'; }
FuzzerInjectionPoint(3);
    function f8(a9, a10) {
FuzzerInjectionPoint(4);
        [0.7203231054980466,0.0,0.30565775390005023,-5.0,-5.0];
FuzzerInjectionPoint(5);
        new Int8Array(13215299);
FuzzerInjectionPoint(6);
        class C19 {

        }
FuzzerInjectionPoint(8);
        const v33 = {

            m(a24, a25) {
FuzzerInjectionPoint(10);
                gc({ type: "minor" });
FuzzerInjectionPoint(11);
                const v32 = {};
FuzzerInjectionPoint(12);
            },

        };
FuzzerInjectionPoint(14);
        v33.m();
FuzzerInjectionPoint(15);
        const v36 = new Date();
FuzzerInjectionPoint(16);
        v36.toLocaleTimeString();
FuzzerInjectionPoint(17);
    }
FuzzerInjectionPoint(18);
    this.constructor = f8;
FuzzerInjectionPoint(19);
    const t18 = this.constructor;
FuzzerInjectionPoint(20);
    t18();
FuzzerInjectionPoint(21);
}
FuzzerInjectionPoint(22);
new F3();
FuzzerInjectionPoint(23);
function F41(a43, a44) {
FuzzerInjectionPoint(24);
    if (!new.target) { throw 'must be called with new'; }
FuzzerInjectionPoint(25);
}
FuzzerInjectionPoint(26);
new F41(3372, 754);
FuzzerInjectionPoint(27);
function f48(a49, a50, a51) {
FuzzerInjectionPoint(28);
    new Array(Int16Array);
FuzzerInjectionPoint(29);
}
FuzzerInjectionPoint(30);
const v54 = f48();
FuzzerInjectionPoint(31);
const v55 = f48();
FuzzerInjectionPoint(32);
%OptimizeFunctionOnNextCall(f48);
FuzzerInjectionPoint(33);
f48(v54, 3, v55);