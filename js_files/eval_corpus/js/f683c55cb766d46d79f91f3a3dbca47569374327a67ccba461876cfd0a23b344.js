
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
function* f0(a1, a2, a3, a4) {
FuzzerInjectionPoint(2);
    function f6() {
FuzzerInjectionPoint(3);
    }
FuzzerInjectionPoint(4);
    const v7 = {};
FuzzerInjectionPoint(5);
    v7.seal(v7);
FuzzerInjectionPoint(6);
    var a = f6;
FuzzerInjectionPoint(7);
    +5;
FuzzerInjectionPoint(8);
    Math.cos(5);
FuzzerInjectionPoint(9);
    const v15 = Uint32Array();
FuzzerInjectionPoint(10);
    const v16 = [-21603.41681207728,0.0,1.0,-4.0,-3.1704553645229616,-2.220446049250313e-16,8.539133097682312e+307,-460.6081428209417];
FuzzerInjectionPoint(11);
    function f17(a18, a19) {
FuzzerInjectionPoint(12);
    }
FuzzerInjectionPoint(13);
    f17(f17, v16);
FuzzerInjectionPoint(14);
    function F21() {
FuzzerInjectionPoint(15);
        if (!new.target) { throw 'must be called with new'; }
FuzzerInjectionPoint(16);
    }
FuzzerInjectionPoint(17);
    const t16 = 11;
FuzzerInjectionPoint(18);
    delete t16[10];
FuzzerInjectionPoint(19);
    const t17 = -0.0;
FuzzerInjectionPoint(20);
    const v26 = t17(F21);
FuzzerInjectionPoint(21);
    v26 ?? v26;
FuzzerInjectionPoint(22);
    let v28 = undefined;
FuzzerInjectionPoint(23);
    v28 = v15;
FuzzerInjectionPoint(24);
    function f29() {
FuzzerInjectionPoint(25);
    }
FuzzerInjectionPoint(26);
    Uint16Array(Int16Array);
FuzzerInjectionPoint(27);
    const v32 = /xyz{93}/mudsg;
FuzzerInjectionPoint(28);
    v32.dotAll = v32;
FuzzerInjectionPoint(29);
    const v33 = /(t(?<a>.)abc+?(?:a?)+)/mdvgiy;
FuzzerInjectionPoint(30);
    v33.unicode = v33;
FuzzerInjectionPoint(31);
    class C34 {

    }
FuzzerInjectionPoint(33);
    const v35 = C34();
FuzzerInjectionPoint(34);
    class C36 {

    }
FuzzerInjectionPoint(36);
    function f37() {
FuzzerInjectionPoint(37);
    }
FuzzerInjectionPoint(38);
    function f38() {
FuzzerInjectionPoint(39);
        return f37;
FuzzerInjectionPoint(40);
    }
FuzzerInjectionPoint(41);
    class C39 extends Int16Array {

    }
FuzzerInjectionPoint(43);
    C39(f29, v35);
FuzzerInjectionPoint(44);
    class C41 extends f38 {

    }
FuzzerInjectionPoint(46);
    function f42(a43, a44) {
FuzzerInjectionPoint(47);
    }
FuzzerInjectionPoint(48);
    f42.g = f42;
FuzzerInjectionPoint(49);
    const v45 = {};
FuzzerInjectionPoint(50);
    class C46 {

    }
FuzzerInjectionPoint(52);
    class C47 {

    }
FuzzerInjectionPoint(54);
    const v48 = {};
FuzzerInjectionPoint(55);
    const v49 = {};
FuzzerInjectionPoint(56);
    class C50 {

    }
FuzzerInjectionPoint(58);
    function f51() {
FuzzerInjectionPoint(59);
    }
FuzzerInjectionPoint(60);
    const v53 = Symbol.toPrimitive;
FuzzerInjectionPoint(61);
    try { ("bigint").at(v53); } catch (e) {}
FuzzerInjectionPoint(62);
    class C56 extends f51 {

    }
FuzzerInjectionPoint(64);
    function F57(a59) {
FuzzerInjectionPoint(65);
        if (!new.target) { throw 'must be called with new'; }
FuzzerInjectionPoint(66);
    }
FuzzerInjectionPoint(67);
    const v62 = new Uint8ClampedArray();
FuzzerInjectionPoint(68);
    Float32Array(F57, v62);
FuzzerInjectionPoint(69);
    function f64() {
FuzzerInjectionPoint(70);
    }
FuzzerInjectionPoint(71);
    f64();
FuzzerInjectionPoint(72);
    const v66 = {};
FuzzerInjectionPoint(73);
}
FuzzerInjectionPoint(74);
f0();
FuzzerInjectionPoint(75);
f0();
FuzzerInjectionPoint(76);
%OptimizeMaglevOnNextCall(f0);
FuzzerInjectionPoint(77);
f0();