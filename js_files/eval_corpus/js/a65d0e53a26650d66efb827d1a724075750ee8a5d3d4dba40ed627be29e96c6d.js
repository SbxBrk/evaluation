
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
function F0() {
FuzzerInjectionPoint(2);
    if (!new.target) { throw 'must be called with new'; }
FuzzerInjectionPoint(3);
}
FuzzerInjectionPoint(4);
new F0();
FuzzerInjectionPoint(5);
function f3() {
FuzzerInjectionPoint(6);
    let v5 = -1073741824;
FuzzerInjectionPoint(7);
    const v11 = {

        [-4294967296](a7) {
FuzzerInjectionPoint(9);
            super[a7] = this;
FuzzerInjectionPoint(10);
            try { a7(a7, this, a7, v5); } catch (e) {}
FuzzerInjectionPoint(11);
        },

        get f() {
FuzzerInjectionPoint(13);
            v5++;
FuzzerInjectionPoint(14);
        },

    };
FuzzerInjectionPoint(16);
}
FuzzerInjectionPoint(17);
f3(-4294967295, Int32Array);
FuzzerInjectionPoint(18);
const v16 = /Jabc|def/mdsgy;
FuzzerInjectionPoint(19);
const v17 = /a(?!bbb|bb)c*/vgiy;
FuzzerInjectionPoint(20);
function f18(a19) {
FuzzerInjectionPoint(21);
}
FuzzerInjectionPoint(22);
const v20 = [341.48219581297667,-Infinity,-4.0,0.12241744615521422,-538616.9441243806,-2.220446049250313e-16];
FuzzerInjectionPoint(23);
function f23(a24, a25, a26, a27) {
FuzzerInjectionPoint(24);
}
FuzzerInjectionPoint(25);
const v28 = f23(v20);
FuzzerInjectionPoint(26);
f23(v20, 1792893264, v20);
FuzzerInjectionPoint(27);
for (let v30 = 0; v30 < 25; v30++) {
FuzzerInjectionPoint(28);
    for (let v31 = 0; v31 < 25; v31++) {
FuzzerInjectionPoint(29);
        const v42 = {

            toString(a33, a34, a35, a36) {
FuzzerInjectionPoint(31);
                this.d;
FuzzerInjectionPoint(32);
                a33 ?? a33;
FuzzerInjectionPoint(33);
                ("object").trimLeft();
FuzzerInjectionPoint(34);
                this === "object";
FuzzerInjectionPoint(35);
            },

        };
FuzzerInjectionPoint(37);
        v42.toString(v28);
FuzzerInjectionPoint(38);
        v42.d = 7;
FuzzerInjectionPoint(39);
        const v44 = {};
FuzzerInjectionPoint(40);
    }
FuzzerInjectionPoint(41);
}
FuzzerInjectionPoint(42);
try { f18.m(v16, v17, Date); } catch (e) {}
FuzzerInjectionPoint(43);
[[]];
FuzzerInjectionPoint(44);
let v48 = -1.7976931348623157e+308;
FuzzerInjectionPoint(45);
v48--;
FuzzerInjectionPoint(46);
const v50 = v48 + v48;
FuzzerInjectionPoint(47);
const v66 = {

    toString(a52, a53, a54, a55) {
FuzzerInjectionPoint(49);
        function f56(a57, a58, a59, a60) {
FuzzerInjectionPoint(50);
            a60 ?? a60;
FuzzerInjectionPoint(51);
            const v63 = ({ ...this }).testRunner;
FuzzerInjectionPoint(52);
            try { v63.quit(); } catch (e) {}
FuzzerInjectionPoint(53);
            return v50;
FuzzerInjectionPoint(54);
        }
FuzzerInjectionPoint(55);
        f56.arguments = f56;
FuzzerInjectionPoint(56);
        f56();
FuzzerInjectionPoint(57);
        return a54;
FuzzerInjectionPoint(58);
    },

};
FuzzerInjectionPoint(60);
v66.toString();