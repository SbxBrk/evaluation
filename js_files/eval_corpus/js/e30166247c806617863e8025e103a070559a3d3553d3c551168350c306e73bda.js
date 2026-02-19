
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
const v1 = new WeakMap();
FuzzerInjectionPoint(2);
const v2 = [-9.10669338445375e+307,5.0,-2.0,-1000000.0,1e-15,-1e-15,-1000000000000.0];
FuzzerInjectionPoint(3);
[-7.118559485013072];
FuzzerInjectionPoint(4);
[-1000000000000.0,-1000000.0];
FuzzerInjectionPoint(5);
const v5 = [1073741824];
FuzzerInjectionPoint(6);
v5.__proto__ = v1;
FuzzerInjectionPoint(7);
new Map();
FuzzerInjectionPoint(8);
const v11 = [3.0,-1.0];
FuzzerInjectionPoint(9);
const v12 = [-1.0,8.257390411983963,4.0,667723.2007742205,0.24643014788887818,0.465170041623721,-4.0,-693964.717776793];
FuzzerInjectionPoint(10);
let v13 = [1.0,725467.1660865778,1.0,-2.220446049250313e-16,-9.409470850486008e+307,2.075961097769783,4.0,3.0,-1000000000000.0];
FuzzerInjectionPoint(11);
function f14() {
FuzzerInjectionPoint(12);
    function f15() {
FuzzerInjectionPoint(13);
        function f16(a17, a18, a19) {
FuzzerInjectionPoint(14);
            ({})[1];
FuzzerInjectionPoint(15);
        }
FuzzerInjectionPoint(16);
        f16();
FuzzerInjectionPoint(17);
        f16();
FuzzerInjectionPoint(18);
    }
FuzzerInjectionPoint(19);
    f15();
FuzzerInjectionPoint(20);
    f15();
FuzzerInjectionPoint(21);
    const v35 = {

        set b(a27) {
FuzzerInjectionPoint(23);
        },

        m(a29, a30, a31) {
FuzzerInjectionPoint(25);
            function f32() {
FuzzerInjectionPoint(26);
            }
FuzzerInjectionPoint(27);
            function f33(a34) {
FuzzerInjectionPoint(28);
            }
FuzzerInjectionPoint(29);
            Object.defineProperty(a30, "g", { enumerable: true, get: f32, set: f33 });
FuzzerInjectionPoint(30);
        },

    };
FuzzerInjectionPoint(32);
    v35.e = v13;
FuzzerInjectionPoint(33);
    const v36 = {};
FuzzerInjectionPoint(34);
    v36.e = v13;
FuzzerInjectionPoint(35);
    function f37(a38, a39, a40) {
FuzzerInjectionPoint(36);
        const v44 = {

            [a38](a42, a43) {
FuzzerInjectionPoint(38);
            },

        };
FuzzerInjectionPoint(40);
        function f45() {
FuzzerInjectionPoint(41);
            const v46 = {

                __proto__: v12,

                maxByteLength: 58884,

                536870889: 44265,

                arguments: v13,

                3: v2,

            };
FuzzerInjectionPoint(48);
            return v46;
FuzzerInjectionPoint(49);
        }
FuzzerInjectionPoint(50);
        f45.__proto__ = v44;
FuzzerInjectionPoint(51);
        v44.undefined();
FuzzerInjectionPoint(52);
        return f37;
FuzzerInjectionPoint(53);
    }
FuzzerInjectionPoint(54);
    %OptimizeFunctionOnNextCall(f37);
FuzzerInjectionPoint(55);
    v36.c = v2;
FuzzerInjectionPoint(56);
    const v48 = {};
FuzzerInjectionPoint(57);
    v48.e = v13;
FuzzerInjectionPoint(58);
    v48.c = v2;
FuzzerInjectionPoint(59);
    v48.b = 58884;
FuzzerInjectionPoint(60);
    const v49 = {};
FuzzerInjectionPoint(61);
    v49.e = v13;
FuzzerInjectionPoint(62);
    v49.c = v2;
FuzzerInjectionPoint(63);
    v49.g = v11;
FuzzerInjectionPoint(64);
    let v51 = ("async").constructor();
FuzzerInjectionPoint(65);
    v51 &&= f37;
FuzzerInjectionPoint(66);
    function F52(a54, a55) {
FuzzerInjectionPoint(67);
        if (!new.target) { throw 'must be called with new'; }
FuzzerInjectionPoint(68);
        this.c = a54;
FuzzerInjectionPoint(69);
        this.c = v2;
FuzzerInjectionPoint(70);
    }
FuzzerInjectionPoint(71);
    new F52(44265, v5);
FuzzerInjectionPoint(72);
    new F52(v35, v12);
FuzzerInjectionPoint(73);
    new F52(v49, v12);
FuzzerInjectionPoint(74);
    return v51;
FuzzerInjectionPoint(75);
}
FuzzerInjectionPoint(76);
f14();
FuzzerInjectionPoint(77);
v13 = v5;
FuzzerInjectionPoint(78);
for (let v61 = 0; v61 < 32; v61++) {
FuzzerInjectionPoint(79);
    v11["p" + v61] = v61;
FuzzerInjectionPoint(80);
}
FuzzerInjectionPoint(81);
f14();
FuzzerInjectionPoint(82);
%OptimizeMaglevOnNextCall(f14);
FuzzerInjectionPoint(83);
f14();