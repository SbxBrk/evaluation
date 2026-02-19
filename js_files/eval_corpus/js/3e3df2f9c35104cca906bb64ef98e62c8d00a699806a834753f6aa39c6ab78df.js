
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
const v3 = [-313.7930927466995];
FuzzerInjectionPoint(2);
const v4 = [0.6627466877326775,-1e-15,-3.0,-4.0,990778.8198447705,6.895232256261579,-4.0,369952.37358111027,2.220446049250313e-16,-6.308203353678432];
FuzzerInjectionPoint(3);
v4[4];
FuzzerInjectionPoint(4);
const v6 = [0.2906890623498962,-2.0,-3.0];
FuzzerInjectionPoint(5);
function f7() {
FuzzerInjectionPoint(6);
    return 10793;
FuzzerInjectionPoint(7);
}
FuzzerInjectionPoint(8);
f7.setTime = v3;
FuzzerInjectionPoint(9);
class C8 extends f7 {

    static {
FuzzerInjectionPoint(11);
        try {
FuzzerInjectionPoint(12);
            super.setTime();
FuzzerInjectionPoint(13);
        } catch(e11) {
FuzzerInjectionPoint(14);
            e11.message = e11;
FuzzerInjectionPoint(15);
        }
FuzzerInjectionPoint(16);
    }

    static n(a13, a14, a15) {
FuzzerInjectionPoint(18);
        const v16 = delete v4[4];
FuzzerInjectionPoint(19);
        v3 & a14;
FuzzerInjectionPoint(20);
        const v18 = super.a;
FuzzerInjectionPoint(21);
        try { new v18(v16, f7); } catch (e) {}
FuzzerInjectionPoint(22);
        const v21 = [v18,a13];
FuzzerInjectionPoint(23);
        Reflect.apply(v6.lastIndexOf, a15, v21);
FuzzerInjectionPoint(24);
        return a13;
FuzzerInjectionPoint(25);
    }

}
FuzzerInjectionPoint(27);
C8.caller = C8;
FuzzerInjectionPoint(28);
const v24 = new C8();
FuzzerInjectionPoint(29);
v24.constructor = f7;
FuzzerInjectionPoint(30);
try { v24.constructor(); } catch (e) {}
FuzzerInjectionPoint(31);
new C8();
FuzzerInjectionPoint(32);
const v27 = new C8();
FuzzerInjectionPoint(33);
const v28 = v27?.constructor;
FuzzerInjectionPoint(34);
try { new v28(); } catch (e) {}
FuzzerInjectionPoint(35);
const v32 = new Float32Array();
FuzzerInjectionPoint(36);
try { BigUint64Array.from(f7); } catch (e) {}
FuzzerInjectionPoint(37);
const v35 = new BigUint64Array();
FuzzerInjectionPoint(38);
try { v35.set(10793); } catch (e) {}
FuzzerInjectionPoint(39);
function f39() {
FuzzerInjectionPoint(40);
    function f40(a41, a42, a43) {
FuzzerInjectionPoint(41);
    }
FuzzerInjectionPoint(42);
    f40.length;
FuzzerInjectionPoint(43);
    const v45 = v35.length;
FuzzerInjectionPoint(44);
    let {...v46} = v35;
FuzzerInjectionPoint(45);
    v46[58];
FuzzerInjectionPoint(46);
    v32.copyWithin(-12, 3354, v45);
FuzzerInjectionPoint(47);
    const v49 = [f40];
FuzzerInjectionPoint(48);
    try { v49.at(v49); } catch (e) {}
FuzzerInjectionPoint(49);
    v49[3];
FuzzerInjectionPoint(50);
    class C52 extends WeakSet {

        static 268435441 = v49;

    }
FuzzerInjectionPoint(53);
}
FuzzerInjectionPoint(54);
f39();
FuzzerInjectionPoint(55);
f39();
FuzzerInjectionPoint(56);
%OptimizeMaglevOnNextCall(f39);
FuzzerInjectionPoint(57);
let {"b":v55,} = v27;
FuzzerInjectionPoint(58);
f39();
FuzzerInjectionPoint(59);
%PrepareFunctionForOptimization(f39);
FuzzerInjectionPoint(60);
f39();
FuzzerInjectionPoint(61);
f39();
FuzzerInjectionPoint(62);
%OptimizeFunctionOnNextCall(f39);
FuzzerInjectionPoint(63);
f39();
FuzzerInjectionPoint(64);
f39();