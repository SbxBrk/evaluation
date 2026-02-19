
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
function f0() {
FuzzerInjectionPoint(2);
    const v24 = {

        set e(a5) {
FuzzerInjectionPoint(4);
            this[536870888] = this;
FuzzerInjectionPoint(5);
            delete this[a5];
FuzzerInjectionPoint(6);
        },

        ["-758239104"](a8, a9) {
FuzzerInjectionPoint(8);
            [4.0,-78310.82503752992,2.0,-1.5508505746911467,0.0];
FuzzerInjectionPoint(9);
            [357.18406254672186,-2.220446049250313e-16];
FuzzerInjectionPoint(10);
            [-2.0,454.445085922119,-1.2300260414716309e+308,-7.363912876205729,1.0];
FuzzerInjectionPoint(11);
            Float64Array();
FuzzerInjectionPoint(12);
            Int32Array();
FuzzerInjectionPoint(13);
            class C17 {

                constructor(a19, a20) {
FuzzerInjectionPoint(15);
                }

            }
FuzzerInjectionPoint(17);
            class C23 extends C17 {

            }
FuzzerInjectionPoint(19);
            return a8;
FuzzerInjectionPoint(20);
        },

        __proto__: "-758239104",

    };
FuzzerInjectionPoint(23);
    return v24;
FuzzerInjectionPoint(24);
}
FuzzerInjectionPoint(25);
class C25 extends f0 {

    #valueOf(a27, a28, a29) {
FuzzerInjectionPoint(27);
    }

}
FuzzerInjectionPoint(29);
new C25();
FuzzerInjectionPoint(30);
new C25();
FuzzerInjectionPoint(31);
function f34(a35) {
FuzzerInjectionPoint(32);
    try { a35.bind(); } catch (e) {}
FuzzerInjectionPoint(33);
    const v39 = {

        3: a35,

        [255](a38) {
FuzzerInjectionPoint(36);
        },

    };
FuzzerInjectionPoint(38);
    const v44 = new SharedArrayBuffer(8, { maxByteLength: 8 });
FuzzerInjectionPoint(39);
    function f45(a46) {
FuzzerInjectionPoint(40);
        with (/\11/msgiy) {
FuzzerInjectionPoint(41);
        }
FuzzerInjectionPoint(42);
        return a46;
FuzzerInjectionPoint(43);
    }
FuzzerInjectionPoint(44);
    const v48 = f45.__lookupSetter__;
FuzzerInjectionPoint(45);
    try { v48(C25); } catch (e) {}
FuzzerInjectionPoint(46);
    const v51 = new Float32Array(v44);
FuzzerInjectionPoint(47);
    v51[1] = v51;
FuzzerInjectionPoint(48);
    const v53 = new Int8Array(255, 255, a35);
FuzzerInjectionPoint(49);
    for (let i = 0; i < 5; i++) {
FuzzerInjectionPoint(50);
        v53.join(a35);
FuzzerInjectionPoint(51);
    }
FuzzerInjectionPoint(52);
}
FuzzerInjectionPoint(53);
f34(f34);
FuzzerInjectionPoint(54);
const v57 = f34(f34);
FuzzerInjectionPoint(55);
function f58(a59, a60) {
FuzzerInjectionPoint(56);
    for (let v62 = 0; v62 < 5; v62++) {
FuzzerInjectionPoint(57);
    }
FuzzerInjectionPoint(58);
}
FuzzerInjectionPoint(59);
%OptimizeFunctionOnNextCall(f34);
FuzzerInjectionPoint(60);
f34(v57);