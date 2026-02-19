
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
[-1024,64,51519,1,11,744156910,256,536870912,1595533594,-300300815];
FuzzerInjectionPoint(2);
[15257,-2147483649,59990];
FuzzerInjectionPoint(3);
function F5(a7, a8, a9) {
FuzzerInjectionPoint(4);
    if (!new.target) { throw 'must be called with new'; }
FuzzerInjectionPoint(5);
    this.c = F5;
FuzzerInjectionPoint(6);
    this.a = a8;
FuzzerInjectionPoint(7);
    this.c = a7;
FuzzerInjectionPoint(8);
    this.f = "h";
FuzzerInjectionPoint(9);
}
FuzzerInjectionPoint(10);
try { F5(); } catch (e) {}
FuzzerInjectionPoint(11);
const t10 = "256";
FuzzerInjectionPoint(12);
t10.c = "256";
FuzzerInjectionPoint(13);
new F5("undefined");
FuzzerInjectionPoint(14);
function f12() {
FuzzerInjectionPoint(15);
}
FuzzerInjectionPoint(16);
([-865879.4747004735]).fill;
FuzzerInjectionPoint(17);
const v18 = new Uint16Array(2991);
FuzzerInjectionPoint(18);
try { Array(); } catch (e) {}
FuzzerInjectionPoint(19);
try { Array.toReversed(); } catch (e) {}
FuzzerInjectionPoint(20);
Array[1949] = Float32Array;
FuzzerInjectionPoint(21);
function f26() {
FuzzerInjectionPoint(22);
}
FuzzerInjectionPoint(23);
function f27() {
FuzzerInjectionPoint(24);
    return f26;
FuzzerInjectionPoint(25);
}
FuzzerInjectionPoint(26);
function f29() {
FuzzerInjectionPoint(27);
    function f32(a33, a34, a35, a36) {
FuzzerInjectionPoint(28);
        a33 * a33;
FuzzerInjectionPoint(29);
        try { a34(); } catch (e) {}
FuzzerInjectionPoint(30);
        a36 ?? a36;
FuzzerInjectionPoint(31);
    }
FuzzerInjectionPoint(32);
    f32(-2.0, f26);
FuzzerInjectionPoint(33);
    function f41(a42) {
FuzzerInjectionPoint(34);
        const v43 = { a: -4294967295, a: -163530867 };
FuzzerInjectionPoint(35);
        v43.f = v43;
FuzzerInjectionPoint(36);
    }
FuzzerInjectionPoint(37);
    f41(-4294967295);
FuzzerInjectionPoint(38);
}
FuzzerInjectionPoint(39);
f29();
FuzzerInjectionPoint(40);
f29();
FuzzerInjectionPoint(41);
const v51 = new Uint32Array(3127);
FuzzerInjectionPoint(42);
function f52() {
FuzzerInjectionPoint(43);
    function f53(a54) {
FuzzerInjectionPoint(44);
        a54 << a54;
FuzzerInjectionPoint(45);
        const v58 = {

            set b(a57) {
FuzzerInjectionPoint(47);
            },

        };
FuzzerInjectionPoint(49);
    }
FuzzerInjectionPoint(50);
    try { f53(v18); } catch (e) {}
FuzzerInjectionPoint(51);
    return v51;
FuzzerInjectionPoint(52);
}
FuzzerInjectionPoint(53);
function f60(a61, a62, a63, a64) {
FuzzerInjectionPoint(54);
}
FuzzerInjectionPoint(55);
class C65 {

}
FuzzerInjectionPoint(57);
C65.bind();
FuzzerInjectionPoint(58);
class C67 {

}
FuzzerInjectionPoint(60);
class C68 {

}
FuzzerInjectionPoint(62);
C68.b = C68;
FuzzerInjectionPoint(63);
f52();
FuzzerInjectionPoint(64);
f52().reduce(f60);
FuzzerInjectionPoint(65);
%OptimizeMaglevOnNextCall(f52);
FuzzerInjectionPoint(66);
f52();