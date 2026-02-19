
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
const v3 = new Int16Array();
FuzzerInjectionPoint(2);
v3[178];
FuzzerInjectionPoint(3);
63 & 63;
FuzzerInjectionPoint(4);
const t1 = 63;
FuzzerInjectionPoint(5);
t1[52] = 63;
FuzzerInjectionPoint(6);
new Int16Array(10);
FuzzerInjectionPoint(7);
[-6808,9007199254740992,2147483648,-7109,128,1052971967,1401542916];
FuzzerInjectionPoint(8);
function F16(a18) {
FuzzerInjectionPoint(9);
    if (!new.target) { throw 'must be called with new'; }
FuzzerInjectionPoint(10);
}
FuzzerInjectionPoint(11);
new F16();
FuzzerInjectionPoint(12);
1.0 & 1.0;
FuzzerInjectionPoint(13);
Uint8Array.prototype = Uint8Array;
FuzzerInjectionPoint(14);
new Uint8Array();
FuzzerInjectionPoint(15);
new Uint16Array();
FuzzerInjectionPoint(16);
const v27 = new Set();
FuzzerInjectionPoint(17);
try { v27.clear(); } catch (e) {}
FuzzerInjectionPoint(18);
for (const v30 of "execution") {
FuzzerInjectionPoint(19);
    v30.search(10);
FuzzerInjectionPoint(20);
    const v34 = { execution: 2.2250738585072014e-308 };
FuzzerInjectionPoint(21);
    gc("async");
FuzzerInjectionPoint(22);
}
FuzzerInjectionPoint(23);
-9 == -9;
FuzzerInjectionPoint(24);
function F40(a42, a43) {
FuzzerInjectionPoint(25);
    if (!new.target) { throw 'must be called with new'; }
FuzzerInjectionPoint(26);
    function f44() {
FuzzerInjectionPoint(27);
    }
FuzzerInjectionPoint(28);
    function f46() {
FuzzerInjectionPoint(29);
        return f44;
FuzzerInjectionPoint(30);
    }
FuzzerInjectionPoint(31);
    function f48() {
FuzzerInjectionPoint(32);
        function f51(a52, a53, a54, a55) {
FuzzerInjectionPoint(33);
            [-163530867,-4294967295,a53];
FuzzerInjectionPoint(34);
        }
FuzzerInjectionPoint(35);
        function f57(a58) {
FuzzerInjectionPoint(36);
            new f46();
FuzzerInjectionPoint(37);
        }
FuzzerInjectionPoint(38);
        f57(-4294967295);
FuzzerInjectionPoint(39);
    }
FuzzerInjectionPoint(40);
    f48();
FuzzerInjectionPoint(41);
    f48();
FuzzerInjectionPoint(42);
    %OptimizeMaglevOnNextCall(f48);
FuzzerInjectionPoint(43);
    f48();
FuzzerInjectionPoint(44);
    class C64 {

    }
FuzzerInjectionPoint(46);
}
FuzzerInjectionPoint(47);
new F40();