
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
function F0() {
FuzzerInjectionPoint(2);
    if (!new.target) { throw 'must be called with new'; }
FuzzerInjectionPoint(3);
    this.g = -33950;
FuzzerInjectionPoint(4);
}
FuzzerInjectionPoint(5);
new F0();
FuzzerInjectionPoint(6);
new F0();
FuzzerInjectionPoint(7);
const v5 = new F0();
FuzzerInjectionPoint(8);
v5.g;
FuzzerInjectionPoint(9);
[-9007199254740990,2011,-43565,62615,2];
FuzzerInjectionPoint(10);
const v11 = [1024];
FuzzerInjectionPoint(11);
function f12(a13, a14) {
FuzzerInjectionPoint(12);
    new BigUint64Array(459);
FuzzerInjectionPoint(13);
    return 4096;
FuzzerInjectionPoint(14);
}
FuzzerInjectionPoint(15);
Object.defineProperty(v11, "toString", { writable: true, enumerable: true, value: f12 });
FuzzerInjectionPoint(16);
const v18 = [9007199254740991];
FuzzerInjectionPoint(17);
-39962 & -39962;
FuzzerInjectionPoint(18);
function f23() {
FuzzerInjectionPoint(19);
}
FuzzerInjectionPoint(20);
class C24 extends f23 {

}
FuzzerInjectionPoint(22);
try { new C24(); } catch (e) {}
FuzzerInjectionPoint(23);
function f27() {
FuzzerInjectionPoint(24);
    const v28 = {};
FuzzerInjectionPoint(25);
    v28.b = v28;
FuzzerInjectionPoint(26);
    return v28;
FuzzerInjectionPoint(27);
}
FuzzerInjectionPoint(28);
let v29 = f27();
FuzzerInjectionPoint(29);
Object.defineProperty(v29, "toString", { writable: true, configurable: true, enumerable: true, value: f12 });
FuzzerInjectionPoint(30);
const v30 = v29?.b;
FuzzerInjectionPoint(31);
v30.valueOf = f27;
FuzzerInjectionPoint(32);
try { new v30(); } catch (e) {}
FuzzerInjectionPoint(33);
const v32 = [-865879.4747004735];
FuzzerInjectionPoint(34);
function f34(a35, a36) {
FuzzerInjectionPoint(35);
    const v39 = new Uint32Array(3127);
FuzzerInjectionPoint(36);
    function f40() {
FuzzerInjectionPoint(37);
        return v39;
FuzzerInjectionPoint(38);
    }
FuzzerInjectionPoint(39);
    return v18;
FuzzerInjectionPoint(40);
}
FuzzerInjectionPoint(41);
BigUint64Array.valueOf = f34;
FuzzerInjectionPoint(42);
Float32Array[2] = Float32Array;
FuzzerInjectionPoint(43);
const v42 = new Float32Array(Float32Array);
FuzzerInjectionPoint(44);
function f43() {
FuzzerInjectionPoint(45);
    const v45 = [4,-61572,9,1957989437,1073741824,128,-2];
FuzzerInjectionPoint(46);
    v45.constructor = f43;
FuzzerInjectionPoint(47);
    try { v45.slice(v11, "Mu"); } catch (e) {}
FuzzerInjectionPoint(48);
    v45.at(BigUint64Array);
FuzzerInjectionPoint(49);
    for (let v48 = 0; v48 < 5; v48++) {
FuzzerInjectionPoint(50);
        v48 * v48;
FuzzerInjectionPoint(51);
        const v50 = v48 - v48;
FuzzerInjectionPoint(52);
        v50 - v50;
FuzzerInjectionPoint(53);
        const v52 = v45[v48];
FuzzerInjectionPoint(54);
        -v52;
FuzzerInjectionPoint(55);
        ~(v29--);
FuzzerInjectionPoint(56);
        const v56 = [v52];
FuzzerInjectionPoint(57);
        v56[0];
FuzzerInjectionPoint(58);
        v56[0];
FuzzerInjectionPoint(59);
    }
FuzzerInjectionPoint(60);
    function f60(a61) {
FuzzerInjectionPoint(61);
        const v62 = a61 / a61;
FuzzerInjectionPoint(62);
        v62 >> v62;
FuzzerInjectionPoint(63);
        const v67 = {

            a: -4294967295,

            a: -163530867,

            ...v32,

            get f() {
FuzzerInjectionPoint(68);
            },

            set b(a66) {
FuzzerInjectionPoint(70);
                super[a66] = this;
FuzzerInjectionPoint(71);
            },

        };
FuzzerInjectionPoint(73);
        v67[0] = v67;
FuzzerInjectionPoint(74);
    }
FuzzerInjectionPoint(75);
    f60(-4294967295);
FuzzerInjectionPoint(76);
    let v70;
FuzzerInjectionPoint(77);
    try { v70 = new Symbol(); } catch (e) {}
FuzzerInjectionPoint(78);
    v70 ?? v70;
FuzzerInjectionPoint(79);
    let v73;
FuzzerInjectionPoint(80);
    try { v73 = new Uint8ClampedArray(v42, Uint8ClampedArray, "Mu"); } catch (e) {}
FuzzerInjectionPoint(81);
    v73[2];
FuzzerInjectionPoint(82);
    1 !== 1;
FuzzerInjectionPoint(83);
    const v77 = new Uint8ClampedArray(1);
FuzzerInjectionPoint(84);
    function f78() {
FuzzerInjectionPoint(85);
        let v79 = -15;
FuzzerInjectionPoint(86);
        v79++;
FuzzerInjectionPoint(87);
        return 128;
FuzzerInjectionPoint(88);
    }
FuzzerInjectionPoint(89);
    v77[Symbol.toPrimitive] = f78;
FuzzerInjectionPoint(90);
    v77[0] = v77;
FuzzerInjectionPoint(91);
}
FuzzerInjectionPoint(92);
try { new f43(); } catch (e) {}
FuzzerInjectionPoint(93);
const v84 = f43();
FuzzerInjectionPoint(94);
v84 ?? v84;
FuzzerInjectionPoint(95);
f43();
FuzzerInjectionPoint(96);
%OptimizeMaglevOnNextCall(f43);
FuzzerInjectionPoint(97);
f43();