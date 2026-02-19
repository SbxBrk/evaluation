
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
const v2 = new Float32Array(139);
FuzzerInjectionPoint(2);
new Uint8Array();
FuzzerInjectionPoint(3);
new BigInt64Array(215);
FuzzerInjectionPoint(4);
[-881.7491504918629];
FuzzerInjectionPoint(5);
const v10 = [-8.808804409818774e+307,-781.7090830374595,-2.0,-1000000.0,0.226774755277388,-5.0,-9.948255724229027,-3.607255134223082,0.9518780603233319,-954650.1361536452];
FuzzerInjectionPoint(6);
const v11 = [-2.2250738585072014e-308,-5.0,-4.0,541054.7214264194,719883.7258034619,1e-15,1e-15,-5.0];
FuzzerInjectionPoint(7);
function f12(a13, a14, a15, a16) {
FuzzerInjectionPoint(8);
    const v22 = {

        __proto__: a16,

        [v10]: a14,

        [5](a18, a19, a20, a21) {
FuzzerInjectionPoint(12);
        },

        a: v2,

    };
FuzzerInjectionPoint(15);
    function F23(a25) {
FuzzerInjectionPoint(16);
        if (!new.target) { throw 'must be called with new'; }
FuzzerInjectionPoint(17);
        this.h = a25;
FuzzerInjectionPoint(18);
    }
FuzzerInjectionPoint(19);
    new F23();
FuzzerInjectionPoint(20);
    class C27 {

        static n(a29, a30, a31, a32) {
FuzzerInjectionPoint(22);
            super.c = this;
FuzzerInjectionPoint(23);
        }

    }
FuzzerInjectionPoint(25);
    new C27();
FuzzerInjectionPoint(26);
    new C27();
FuzzerInjectionPoint(27);
    const v36 = {};
FuzzerInjectionPoint(28);
    v36.length = 512;
FuzzerInjectionPoint(29);
    const v37 = [2.0291396354569037e+307,1000000000000.0,6.026000343227107,674285.3482460219,1e-15,1.0393243754485536e+308];
FuzzerInjectionPoint(30);
    const v39 = [];
FuzzerInjectionPoint(31);
    ([-1.3574553894600022e+308,-508.45764811171665,-2.220446049250313e-16,0.11008066792776194,159079.7054667559,-7.846926850296672,1000000000.0,-2.220446049250313e-16,161498.00076074502])?.forEach;
FuzzerInjectionPoint(32);
    const v42 = [1.6842356785931765e+308];
FuzzerInjectionPoint(33);
    try { v42.every(); } catch (e) {}
FuzzerInjectionPoint(34);
    const v45 = this.console;
FuzzerInjectionPoint(35);
    v45.profileEnd();
FuzzerInjectionPoint(36);
    v45.profile();
FuzzerInjectionPoint(37);
    function f49(a50) {
FuzzerInjectionPoint(38);
        try { ("callee").localeCompare(this); } catch (e) {}
FuzzerInjectionPoint(39);
    }
FuzzerInjectionPoint(40);
    this[Symbol.toPrimitive] = f49;
FuzzerInjectionPoint(41);
    const v55 = this.console;
FuzzerInjectionPoint(42);
    v55.warn(v55, this);
FuzzerInjectionPoint(43);
    Reflect.apply(v37.includes, v36, v39);
FuzzerInjectionPoint(44);
    return v22;
FuzzerInjectionPoint(45);
}
FuzzerInjectionPoint(46);
f12(5, f12(5, Uint8Array, 215, v11), 5, v11);
FuzzerInjectionPoint(47);
function f61() {
FuzzerInjectionPoint(48);
    function f62(a63, a64, a65) {
FuzzerInjectionPoint(49);
    }
FuzzerInjectionPoint(50);
    %OptimizeFunctionOnNextCall(f62);
FuzzerInjectionPoint(51);
    f62();
FuzzerInjectionPoint(52);
}
FuzzerInjectionPoint(53);
f61();
FuzzerInjectionPoint(54);
%OptimizeMaglevOnNextCall(f61);