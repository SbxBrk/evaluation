
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
let v2;
FuzzerInjectionPoint(2);
try { v2 = Uint32Array.toLocaleString(); } catch (e) {}
FuzzerInjectionPoint(3);
/I?/mugiy;
FuzzerInjectionPoint(4);
function f4() {
FuzzerInjectionPoint(5);
}
FuzzerInjectionPoint(6);
function f5(a6, a7) {
FuzzerInjectionPoint(7);
}
FuzzerInjectionPoint(8);
function f8(a9, a10, a11) {
FuzzerInjectionPoint(9);
    function f12(a13, a14, a15) {
FuzzerInjectionPoint(10);
        a13.g = a13;
FuzzerInjectionPoint(11);
        return f8;
FuzzerInjectionPoint(12);
    }
FuzzerInjectionPoint(13);
    const v16 = f12(f12);
FuzzerInjectionPoint(14);
    delete Uint16Array[gc];
FuzzerInjectionPoint(15);
    new Int8Array(a10);
FuzzerInjectionPoint(16);
    const v23 = new Uint16Array();
FuzzerInjectionPoint(17);
    Symbol.name;
FuzzerInjectionPoint(18);
    const v27 = {

        get f() {
FuzzerInjectionPoint(20);
            return f4;
FuzzerInjectionPoint(21);
        },

    };
FuzzerInjectionPoint(23);
    v23[v2] = 12;
FuzzerInjectionPoint(24);
    const v28 = [-1000000000000.0,-367.81301734010196,-476.74454452527516,-2.6076772957175923e+306,1.7976931348623157e+308,0.11176331082589741,Infinity,1000000.0];
FuzzerInjectionPoint(25);
    try { v28.reduceRight(v16); } catch (e) {}
FuzzerInjectionPoint(26);
    class C31 extends Date {

        static {
FuzzerInjectionPoint(28);
        }

    }
FuzzerInjectionPoint(30);
}
FuzzerInjectionPoint(31);
f8(f4, f5);
FuzzerInjectionPoint(32);
f8();
FuzzerInjectionPoint(33);
%OptimizeFunctionOnNextCall(f8);
FuzzerInjectionPoint(34);
f8();