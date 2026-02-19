
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
function f0() {
FuzzerInjectionPoint(2);
}
FuzzerInjectionPoint(3);
function f1() {
FuzzerInjectionPoint(4);
    return f0;
FuzzerInjectionPoint(5);
}
FuzzerInjectionPoint(6);
function F2(a4, a5) {
FuzzerInjectionPoint(7);
    if (!new.target) { throw 'must be called with new'; }
FuzzerInjectionPoint(8);
    this.g = f1;
FuzzerInjectionPoint(9);
    this.g = a5;
FuzzerInjectionPoint(10);
}
FuzzerInjectionPoint(11);
const v6 = new F2(f0, f1);
FuzzerInjectionPoint(12);
const v7 = new F2(v6, f0);
FuzzerInjectionPoint(13);
new F2(v7, v6);
FuzzerInjectionPoint(14);
function f9() {
FuzzerInjectionPoint(15);
    return v6;
FuzzerInjectionPoint(16);
}
FuzzerInjectionPoint(17);
/a\Bb/mdvsgiy;
FuzzerInjectionPoint(18);
/[^a\W]/udsy;
FuzzerInjectionPoint(19);
/a{1,2}?/di;
FuzzerInjectionPoint(20);
const v18 = [-21603.41681207728,0.0,1.0,-4.0,-3.1704553645229616,-2.220446049250313e-16,8.539133097682312e+307,-460.6081428209417];
FuzzerInjectionPoint(21);
function f19(a20, a21) {
FuzzerInjectionPoint(22);
    function f22() {
FuzzerInjectionPoint(23);
        new Uint32Array(Uint32Array);
FuzzerInjectionPoint(24);
        return 8;
FuzzerInjectionPoint(25);
    }
FuzzerInjectionPoint(26);
    a21[Symbol.toPrimitive] = f22;
FuzzerInjectionPoint(27);
    const v29 = {

        [v18]: a21,

        get f() {
FuzzerInjectionPoint(30);
            return f9;
FuzzerInjectionPoint(31);
        },

        get f() {
FuzzerInjectionPoint(33);
        },

    };
FuzzerInjectionPoint(35);
    class C32 {

        1662560204;

    }
FuzzerInjectionPoint(38);
    new C32();
FuzzerInjectionPoint(39);
    function f34() {
FuzzerInjectionPoint(40);
        return { ..."12" };
FuzzerInjectionPoint(41);
    }
FuzzerInjectionPoint(42);
    const v38 = f34()[1];
FuzzerInjectionPoint(43);
    class C39 {

        valueOf(a41, a42, a43) {
FuzzerInjectionPoint(45);
            Object.defineProperty(a41, 9, { get: f34, set: v38 });
FuzzerInjectionPoint(46);
        }

    }
FuzzerInjectionPoint(48);
    const v46 = new ArrayBuffer(4, { maxByteLength: 4 });
FuzzerInjectionPoint(49);
    new BigUint64Array(v46);
FuzzerInjectionPoint(50);
    class C49 {

    }
FuzzerInjectionPoint(52);
    new C49(v7, v29);
FuzzerInjectionPoint(53);
    return f19;
FuzzerInjectionPoint(54);
}
FuzzerInjectionPoint(55);
f19(f19, v18);
FuzzerInjectionPoint(56);
new Float32Array(8);
FuzzerInjectionPoint(57);
const v55 = new Float64Array(127);
FuzzerInjectionPoint(58);
const v58 = new Int32Array(268435439);
FuzzerInjectionPoint(59);
const v59 = [8,268435439,Float32Array,v58,v58];
FuzzerInjectionPoint(60);
const v61 = new Int8Array();
FuzzerInjectionPoint(61);
const v62 = { ...v61 };
FuzzerInjectionPoint(62);
[v58,[Int32Array,v59,v55,Int32Array,127],268435439,Int32Array];
FuzzerInjectionPoint(63);
[-1.7976931348623157e+308,5.209235480375991,1.7976931348623157e+308,-430740.67282223655,-3.0,-1.650959209726043e+308,1000000.0];
FuzzerInjectionPoint(64);
const v67 = new BigInt64Array();
FuzzerInjectionPoint(65);
v67.slice(BigInt64Array);
FuzzerInjectionPoint(66);
let v71 = "-2147483647" ** -536738994;
FuzzerInjectionPoint(67);
v71--;
FuzzerInjectionPoint(68);
function f73() {
FuzzerInjectionPoint(69);
    const v74 = {};
FuzzerInjectionPoint(70);
    const v77 = new Int32Array();
FuzzerInjectionPoint(71);
    v77.set(286462.6141604115);
FuzzerInjectionPoint(72);
}
FuzzerInjectionPoint(73);
new BigInt64Array(128);
FuzzerInjectionPoint(74);
[382299.7444413591,-1.302638987130635,1000000000.0,1.0,-1.0,-0.0,0.9865918883531873,0.8105911753893899,-264614.8352235184,4.0];
FuzzerInjectionPoint(75);
[-1000000000.0,759173.5443921434,2.2250738585072014e-308,-1000000.0];
FuzzerInjectionPoint(76);
function F83() {
FuzzerInjectionPoint(77);
    if (!new.target) { throw 'must be called with new'; }
FuzzerInjectionPoint(78);
}
FuzzerInjectionPoint(79);
const v85 = new F83();
FuzzerInjectionPoint(80);
const v86 = new F83();
FuzzerInjectionPoint(81);
new F83();
FuzzerInjectionPoint(82);
class C90 {

}
FuzzerInjectionPoint(84);
class C91 {

}
FuzzerInjectionPoint(86);
const v93 = [11,F83];
FuzzerInjectionPoint(87);
const v94 = [-4294967296,-4294967296];
FuzzerInjectionPoint(88);
("stack").lastIndexOf("stack");
FuzzerInjectionPoint(89);
const v98 = { ...10 };
FuzzerInjectionPoint(90);
const v99 = [v86,v85,v94,v86];
FuzzerInjectionPoint(91);
delete v93[10];
FuzzerInjectionPoint(92);
try {
FuzzerInjectionPoint(93);
const t0 = -0.0;
FuzzerInjectionPoint(94);
t0(v99);
FuzzerInjectionPoint(95);
} catch (e) {}