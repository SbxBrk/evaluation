
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
class C3 {

    n(a5, a6) {
FuzzerInjectionPoint(3);
        [a6,a6,a6];
FuzzerInjectionPoint(4);
        [a5,255,"f",a6,this];
FuzzerInjectionPoint(5);
        return a6;
FuzzerInjectionPoint(6);
    }

    [127];

    f;

}
FuzzerInjectionPoint(10);
function f14(a15, a16, a17, a18) {
FuzzerInjectionPoint(11);
    const v28 = {

        g: C3,

        m(a20, a21, a22) {
FuzzerInjectionPoint(14);
            function F23(a25, a26, a27) {
FuzzerInjectionPoint(15);
                if (!new.target) { throw 'must be called with new'; }
FuzzerInjectionPoint(16);
                this.g = a25;
FuzzerInjectionPoint(17);
            }
FuzzerInjectionPoint(18);
            return F23;
FuzzerInjectionPoint(19);
        },

    };
FuzzerInjectionPoint(21);
}
FuzzerInjectionPoint(22);
f14(C3, C3, 0.0, f14);
FuzzerInjectionPoint(23);
f14(C3, C3, 0.0, f14);
FuzzerInjectionPoint(24);
let v31 = 640;
FuzzerInjectionPoint(25);
v31--;
FuzzerInjectionPoint(26);
4 < 4;
FuzzerInjectionPoint(27);
2 - 2;
FuzzerInjectionPoint(28);
class C38 {

}
FuzzerInjectionPoint(30);
Number.isNaN();
FuzzerInjectionPoint(31);
try {
FuzzerInjectionPoint(32);
const t0 = "d";
FuzzerInjectionPoint(33);
t0();
FuzzerInjectionPoint(34);
} catch (e) {}
FuzzerInjectionPoint(35);
const v45 = [-1000000.0];
FuzzerInjectionPoint(36);
function f46(a47, a48, a49) {
FuzzerInjectionPoint(37);
    a49 >>> a49;
FuzzerInjectionPoint(38);
    a49 >>> a49;
FuzzerInjectionPoint(39);
    ({ h: v45, 2: a49, e: v31 })[2];
FuzzerInjectionPoint(40);
    const v54 = [536870912,4096,-65536,518643450];
FuzzerInjectionPoint(41);
    function F56(a58, a59) {
FuzzerInjectionPoint(42);
        if (!new.target) { throw 'must be called with new'; }
FuzzerInjectionPoint(43);
    }
FuzzerInjectionPoint(44);
    let v60 = "asyncIterator";
FuzzerInjectionPoint(45);
    class C62 {

    }
FuzzerInjectionPoint(47);
    const v63 = new C62();
FuzzerInjectionPoint(48);
    function f64(a65, a66) {
FuzzerInjectionPoint(49);
        const v69 = new Uint8ClampedArray();
FuzzerInjectionPoint(50);
        const v71 = new Float32Array();
FuzzerInjectionPoint(51);
        a65[16] = a65;
FuzzerInjectionPoint(52);
        const v89 = {

            a: a66,

            c: v71,

            h: v45,

            ...v71,

            f: a65,

            [2](a73) {
FuzzerInjectionPoint(59);
                v60 &= v60;
FuzzerInjectionPoint(60);
            },

            set d(a75) {
FuzzerInjectionPoint(62);
            },

            set e(a77) {
FuzzerInjectionPoint(64);
                super[F56] = a65;
FuzzerInjectionPoint(65);
            },

            h: -999583.6677010162,

            [2](a79, a80, a81) {
FuzzerInjectionPoint(68);
            },

            arguments: v54,

            d: 2,

            h: 4.0,

            [a65]: v63,

            [v69](a83, a84, a85) {
FuzzerInjectionPoint(74);
            },

            m(a87, a88) {
FuzzerInjectionPoint(76);
            },

        };
FuzzerInjectionPoint(78);
    }
FuzzerInjectionPoint(79);
    f64(v63);
FuzzerInjectionPoint(80);
    class C91 {

        constructor(a93, a94) {
FuzzerInjectionPoint(82);
            f64(this);
FuzzerInjectionPoint(83);
            %OptimizeFunctionOnNextCall(f64);
FuzzerInjectionPoint(84);
            f64(this);
FuzzerInjectionPoint(85);
        }

    }
FuzzerInjectionPoint(87);
    new C91();
FuzzerInjectionPoint(88);
    return -4;
FuzzerInjectionPoint(89);
}
FuzzerInjectionPoint(90);
f46();
FuzzerInjectionPoint(91);
f46(Number);
FuzzerInjectionPoint(92);
%OptimizeMaglevOnNextCall(f46);
FuzzerInjectionPoint(93);
f46();