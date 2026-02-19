
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
function f2(a3, a4, a5) {
FuzzerInjectionPoint(2);
    function f6() {
FuzzerInjectionPoint(3);
        return Int16Array;
FuzzerInjectionPoint(4);
    }
FuzzerInjectionPoint(5);
    const v7 = f2();
FuzzerInjectionPoint(6);
    f6();
FuzzerInjectionPoint(7);
    f6();
FuzzerInjectionPoint(8);
    Map();
FuzzerInjectionPoint(9);
    const t4 = "byteOffset";
FuzzerInjectionPoint(10);
    t4[9] = "byteOffset";
FuzzerInjectionPoint(11);
    function F13(a15, a16) {
FuzzerInjectionPoint(12);
        if (!new.target) { throw 'must be called with new'; }
FuzzerInjectionPoint(13);
    }
FuzzerInjectionPoint(14);
    new F13();
FuzzerInjectionPoint(15);
    const v18 = a3();
FuzzerInjectionPoint(16);
    function F19(a21) {
FuzzerInjectionPoint(17);
        if (!new.target) { throw 'must be called with new'; }
FuzzerInjectionPoint(18);
    }
FuzzerInjectionPoint(19);
    class C22 extends F19 {

    }
FuzzerInjectionPoint(21);
    try { C22(); } catch (e) {}
FuzzerInjectionPoint(22);
    const t21 = v18.__defineGetter__;
FuzzerInjectionPoint(23);
    t21(a3, v7);
FuzzerInjectionPoint(24);
    function f26() {
FuzzerInjectionPoint(25);
    }
FuzzerInjectionPoint(26);
    const v27 = f26();
FuzzerInjectionPoint(27);
    v27.f = v27;
FuzzerInjectionPoint(28);
    const v28 = [-750.2644733542634];
FuzzerInjectionPoint(29);
    const v29 = [-21603.41681207728,0.0,1.0,-4.0,-3.1704553645229616,-2.220446049250313e-16,8.539133097682312e+307,-460.6081428209417];
FuzzerInjectionPoint(30);
    const v30 = [252245.25675469032,0.19487548234702645];
FuzzerInjectionPoint(31);
    function f31(a32, a33) {
FuzzerInjectionPoint(32);
        const v34 = { [v28]: v28, [v29]: a33, b: v30 };
FuzzerInjectionPoint(33);
    }
FuzzerInjectionPoint(34);
    const v35 = f31(v29);
FuzzerInjectionPoint(35);
    const v36 = f31();
FuzzerInjectionPoint(36);
    v36[1] = v36;
FuzzerInjectionPoint(37);
    const v37 = f31(v28, a3);
FuzzerInjectionPoint(38);
    function f38(a39, a40) {
FuzzerInjectionPoint(39);
        return a39.flatMap(v37);
FuzzerInjectionPoint(40);
    }
FuzzerInjectionPoint(41);
    const v42 = f38(v29, v35);
FuzzerInjectionPoint(42);
    f38(v29, v37);
FuzzerInjectionPoint(43);
    class C44 {

        #m(a46, a47) {
FuzzerInjectionPoint(45);
        }

    }
FuzzerInjectionPoint(47);
    v37();
FuzzerInjectionPoint(48);
    function f49(a50, a51, a52, a53) {
FuzzerInjectionPoint(49);
        return f49;
FuzzerInjectionPoint(50);
    }
FuzzerInjectionPoint(51);
    f49.arguments;
FuzzerInjectionPoint(52);
    const v55 = f49();
FuzzerInjectionPoint(53);
    let v56;
FuzzerInjectionPoint(54);
    try { v56 = v55(v36, -2406, v35, Int16Array); } catch (e) {}
FuzzerInjectionPoint(55);
    const v57 = [-2.220446049250313e-16];
FuzzerInjectionPoint(56);
    const t55 = {};
FuzzerInjectionPoint(57);
    t55.b = -1353212514n;
FuzzerInjectionPoint(58);
    const t57 = {};
FuzzerInjectionPoint(59);
    t57.c = v57;
FuzzerInjectionPoint(60);
    let v61 = "bigint";
FuzzerInjectionPoint(61);
    v61--;
FuzzerInjectionPoint(62);
    const v63 = [4,129,4294967295,127,536870888,65537,-34973,-2147483648,-58606,-2147483647];
FuzzerInjectionPoint(63);
    function F64(a66, a67) {
FuzzerInjectionPoint(64);
        if (!new.target) { throw 'must be called with new'; }
FuzzerInjectionPoint(65);
    }
FuzzerInjectionPoint(66);
    new F64();
FuzzerInjectionPoint(67);
    const v69 = f26();
FuzzerInjectionPoint(68);
    v69.b = v69;
FuzzerInjectionPoint(69);
    const v71 = f26()[3];
FuzzerInjectionPoint(70);
    v71[0] = v71;
FuzzerInjectionPoint(71);
    const v72 = [3,13,-536870912,6,512,-268435456];
FuzzerInjectionPoint(72);
    const v73 = v63.keys;
FuzzerInjectionPoint(73);
    try { v73(); } catch (e) {}
FuzzerInjectionPoint(74);
    v72[1894];
FuzzerInjectionPoint(75);
    [1073741823,1073741825,-46433,-1981471400,8,150907829,6];
FuzzerInjectionPoint(76);
    v42[65535];
FuzzerInjectionPoint(77);
    function f79(a80, a81, a82) {
FuzzerInjectionPoint(78);
        return f2;
FuzzerInjectionPoint(79);
    }
FuzzerInjectionPoint(80);
    f79(v37, f49, v56);
FuzzerInjectionPoint(81);
    function f84(a85, a86, a87, a88) {
FuzzerInjectionPoint(82);
        return a85;
FuzzerInjectionPoint(83);
    }
FuzzerInjectionPoint(84);
    f84();
FuzzerInjectionPoint(85);
    return v30;
FuzzerInjectionPoint(86);
}