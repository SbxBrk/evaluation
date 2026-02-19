
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
-7n === -7n;
FuzzerInjectionPoint(2);
[-5.0,1.258608627440243e+308,1000.0,-633.7865656586104,0.8736029730996737,-1.5682883909614458e+308,0.19349254048427067,-4.0];
FuzzerInjectionPoint(3);
function f9() {
FuzzerInjectionPoint(4);
    const v10 = [536870912,4];
FuzzerInjectionPoint(5);
    v10[7] = 6.832527073193283;
FuzzerInjectionPoint(6);
    for (let [i14, i15] = (() => {
FuzzerInjectionPoint(7);
            0 >>> 0;
FuzzerInjectionPoint(8);
            return [0, 10];
FuzzerInjectionPoint(9);
        })();

        i14 || i14, i14;

        ) {
FuzzerInjectionPoint(12);
    }
FuzzerInjectionPoint(13);
    const v22 = v10[7] ?? f9;
FuzzerInjectionPoint(14);
    v22 ?? v22;
FuzzerInjectionPoint(15);
    function f24() {
FuzzerInjectionPoint(16);
    }
FuzzerInjectionPoint(17);
    const v26 = [162419025,-5978,-4294967296];
FuzzerInjectionPoint(18);
    [-6,536870889];
FuzzerInjectionPoint(19);
    class C28 {

        static #p(a30, a31, a32) {
FuzzerInjectionPoint(21);
        }

        #n(a34, a35, a36, a37) {
FuzzerInjectionPoint(23);
            a35(v26);
FuzzerInjectionPoint(24);
            f24();
FuzzerInjectionPoint(25);
        }

    }
FuzzerInjectionPoint(27);
    try { C28.apply(null, C28); } catch (e) {}
FuzzerInjectionPoint(28);
    try { C28(); } catch (e) {}
FuzzerInjectionPoint(29);
    const v42 = [-865879.4747004735];
FuzzerInjectionPoint(30);
    function f43() {
FuzzerInjectionPoint(31);
        for (let v44 = 0; v44 < 5; v44++) {
FuzzerInjectionPoint(32);
            [];
FuzzerInjectionPoint(33);
        }
FuzzerInjectionPoint(34);
        const v48 = {

            ...v42,

            set b(a47) {
FuzzerInjectionPoint(37);
            },

        };
FuzzerInjectionPoint(39);
        v48[0] = v48;
FuzzerInjectionPoint(40);
    }
FuzzerInjectionPoint(41);
    f43();
FuzzerInjectionPoint(42);
}
FuzzerInjectionPoint(43);
f9();
FuzzerInjectionPoint(44);
f9();
FuzzerInjectionPoint(45);
%OptimizeMaglevOnNextCall(f9);
FuzzerInjectionPoint(46);
f9();
FuzzerInjectionPoint(47);
const v55 = new Float32Array(1767);
FuzzerInjectionPoint(48);
v55[Symbol.toPrimitive] = f9;
FuzzerInjectionPoint(49);
v55[35] = v55;
FuzzerInjectionPoint(50);
new Int32Array(14);
FuzzerInjectionPoint(51);
1024 == 1024;
FuzzerInjectionPoint(52);
new Int8Array(1024);
FuzzerInjectionPoint(53);
const v65 = -Infinity;
FuzzerInjectionPoint(54);
v65 / v65;
FuzzerInjectionPoint(55);
-Math.tanh(v65);
FuzzerInjectionPoint(56);
const v70 = /abc?/musg;
FuzzerInjectionPoint(57);
const v71 = /W/dsgi;
FuzzerInjectionPoint(58);
const v72 = /ab\b\d\bcd/mvsgi;
FuzzerInjectionPoint(59);
v72.f = v70;
FuzzerInjectionPoint(60);
function f73(a74, a75) {
FuzzerInjectionPoint(61);
    a74.f = f73;
FuzzerInjectionPoint(62);
    a75 ?? a75;
FuzzerInjectionPoint(63);
    a74.f = a75;
FuzzerInjectionPoint(64);
    const t63 = ({ 105: a74 })[105];
FuzzerInjectionPoint(65);
    t63.f = a74;
FuzzerInjectionPoint(66);
    const v79 = v70.f;
FuzzerInjectionPoint(67);
    v79 ?? v79;
FuzzerInjectionPoint(68);
    return v70;
FuzzerInjectionPoint(69);
}
FuzzerInjectionPoint(70);
try { f73(v72, Float32Array); } catch (e) {}
FuzzerInjectionPoint(71);
f73(v71);
FuzzerInjectionPoint(72);
f73(v70.__proto__);
FuzzerInjectionPoint(73);
%OptimizeMaglevOnNextCall(f73);
FuzzerInjectionPoint(74);
f73(v72);