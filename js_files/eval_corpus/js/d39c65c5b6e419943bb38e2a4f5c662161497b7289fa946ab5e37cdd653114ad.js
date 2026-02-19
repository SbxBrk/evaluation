
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
const v1 = new WeakSet();
FuzzerInjectionPoint(2);
const v2 = [WeakSet];
FuzzerInjectionPoint(3);
const v3 = [v2,v1,v2,v1,WeakSet];
FuzzerInjectionPoint(4);
[v3];
FuzzerInjectionPoint(5);
function f5(a6) {
FuzzerInjectionPoint(6);
    a6[0];
FuzzerInjectionPoint(7);
    const v19 = {

        ...a6,

        set h(a9) {
FuzzerInjectionPoint(10);
            try { new a9(); } catch (e) {}
FuzzerInjectionPoint(11);
        },

        b: v3,

        f: a6,

        toString(a12, a13, a14) {
FuzzerInjectionPoint(15);
            %VerifyType(a12);
FuzzerInjectionPoint(16);
            super.b;
FuzzerInjectionPoint(17);
            const v16 = super.h;
FuzzerInjectionPoint(18);
            delete a14[a14];
FuzzerInjectionPoint(19);
            let v18 = new WebAssembly.Tag({parameters: ["i32", "i32", "f64", "i32"]});
FuzzerInjectionPoint(20);
            return v16;
FuzzerInjectionPoint(21);
        },

    };
FuzzerInjectionPoint(23);
    return v19;
FuzzerInjectionPoint(24);
}
FuzzerInjectionPoint(25);
f5(v2);
FuzzerInjectionPoint(26);
f5(v3);
FuzzerInjectionPoint(27);
f5(v2);
FuzzerInjectionPoint(28);
const v23 = /xyz??(?: foo )/mv;
FuzzerInjectionPoint(29);
v23.b = v23;
FuzzerInjectionPoint(30);
/[x\dz]iy\P{Decimal_Number}/dvsgiy;
FuzzerInjectionPoint(31);
const v25 = /l9a[^a]/mvs;
FuzzerInjectionPoint(32);
v25.b = v25;
FuzzerInjectionPoint(33);
const v28 = new Int8Array(4);
FuzzerInjectionPoint(34);
v28[2];
FuzzerInjectionPoint(35);
const v32 = new Uint8Array(36);
FuzzerInjectionPoint(36);
try { v32.join(v1); } catch (e) {}
FuzzerInjectionPoint(37);
Int16Array.length;
FuzzerInjectionPoint(38);
const v37 = new Int16Array(3034);
FuzzerInjectionPoint(39);
v37[825];
FuzzerInjectionPoint(40);
const v39 = [197860115,57842,-14459,-16,1401784937,9223372036854775807,4,32684];
FuzzerInjectionPoint(41);
try { v39.keys(); } catch (e) {}
FuzzerInjectionPoint(42);
const v41 = [-4096,6,977938630,35991,536870887];
FuzzerInjectionPoint(43);
const v42 = [1e-15,646.3763359711004,-1e-15,-1000000000.0,0.4260356469457214,-5.980583245907436,-2.0,-9.471286737353397,865.7145508523545];
FuzzerInjectionPoint(44);
function F43(a45, a46, a47, a48) {
FuzzerInjectionPoint(45);
    if (!new.target) { throw 'must be called with new'; }
FuzzerInjectionPoint(46);
    try { a46.some(v32); } catch (e) {}
FuzzerInjectionPoint(47);
    a47 ?? a47;
FuzzerInjectionPoint(48);
    a48 ?? a48;
FuzzerInjectionPoint(49);
    a46[7] = a46;
FuzzerInjectionPoint(50);
}
FuzzerInjectionPoint(51);
F43.prototype = F43;
FuzzerInjectionPoint(52);
new F43(v39, v42);
FuzzerInjectionPoint(53);
class C53 {

    constructor(a55, a56) {
FuzzerInjectionPoint(55);
        try { a55.toString(); } catch (e) {}
FuzzerInjectionPoint(56);
        a55.f = a55;
FuzzerInjectionPoint(57);
    }

    e = F43;

}
FuzzerInjectionPoint(60);
const v58 = new C53(v41);
FuzzerInjectionPoint(61);
const v59 = v58.e;
FuzzerInjectionPoint(62);
try { new v59(v41, Int16Array, Uint8Array, Int16Array); } catch (e) {}
FuzzerInjectionPoint(63);
const v65 = new Int32Array(16);
FuzzerInjectionPoint(64);
const v66 = /W/dsgi;
FuzzerInjectionPoint(65);
const v67 = /ab\b\d\bcd/mvsgi;
FuzzerInjectionPoint(66);
function f68(a69, a70) {
FuzzerInjectionPoint(67);
    a69--;
FuzzerInjectionPoint(68);
    a70 ?? a70;
FuzzerInjectionPoint(69);
    let v73;
FuzzerInjectionPoint(70);
    try { v73 = a69.compile(a70, -65535n); } catch (e) {}
FuzzerInjectionPoint(71);
    v73 ?? v73;
FuzzerInjectionPoint(72);
    const v75 = { 105: a69, ...v65 };
FuzzerInjectionPoint(73);
    const v76 = v75[105];
FuzzerInjectionPoint(74);
    v76 & v76;
FuzzerInjectionPoint(75);
    const v78 = v76.constructor;
FuzzerInjectionPoint(76);
    function F79(a81, a82, a83) {
FuzzerInjectionPoint(77);
        if (!new.target) { throw 'must be called with new'; }
FuzzerInjectionPoint(78);
        this(v78);
FuzzerInjectionPoint(79);
        a81.compile(v75);
FuzzerInjectionPoint(80);
    }
FuzzerInjectionPoint(81);
    return a70;
FuzzerInjectionPoint(82);
}
FuzzerInjectionPoint(83);
const v86 = f68(4085n);
FuzzerInjectionPoint(84);
v86 ?? v86;
FuzzerInjectionPoint(85);
f68(v66);
FuzzerInjectionPoint(86);
%OptimizeMaglevOnNextCall(f68);
FuzzerInjectionPoint(87);
f68(v67);
FuzzerInjectionPoint(88);
new v59(v39, v41);
FuzzerInjectionPoint(89);
const v92 = new Uint8ClampedArray(v42, v59);
FuzzerInjectionPoint(90);
v92[7] = v92;
FuzzerInjectionPoint(91);
const v93 = v92.constructor;
FuzzerInjectionPoint(92);
try { new v93(v93, v65, v2); } catch (e) {}
FuzzerInjectionPoint(93);
const v95 = new v93(v42);
FuzzerInjectionPoint(94);
v95.g = v95;