
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
function f3() {
FuzzerInjectionPoint(2);
    return -1000000.0;
FuzzerInjectionPoint(3);
}
FuzzerInjectionPoint(4);
function f4(a5) {
FuzzerInjectionPoint(5);
    return { [f3]: f3 };
FuzzerInjectionPoint(6);
}
FuzzerInjectionPoint(7);
try { new f4(0.5745645842357288); } catch (e) {}
FuzzerInjectionPoint(8);
const v8 = f4(f4);
FuzzerInjectionPoint(9);
const v9 = f4(v8);
FuzzerInjectionPoint(10);
const v10 = f4(v8);
FuzzerInjectionPoint(11);
v10.h = v10;
FuzzerInjectionPoint(12);
new Float32Array(1);
FuzzerInjectionPoint(13);
try { new Uint32Array(Float32Array, v9, Float32Array); } catch (e) {}
FuzzerInjectionPoint(14);
new Uint32Array(257);
FuzzerInjectionPoint(15);
3910 >>> 3910;
FuzzerInjectionPoint(16);
const v21 = new Float64Array(3910);
FuzzerInjectionPoint(17);
try { v21.toString(); } catch (e) {}
FuzzerInjectionPoint(18);
function f23() {
FuzzerInjectionPoint(19);
    return f23;
FuzzerInjectionPoint(20);
}
FuzzerInjectionPoint(21);
f23.length = f23;
FuzzerInjectionPoint(22);
const v24 = [-865879.4747004735];
FuzzerInjectionPoint(23);
function f25() {
FuzzerInjectionPoint(24);
    for (let v27 = 0; v27 < 5; v27++) {
FuzzerInjectionPoint(25);
        -v27;
FuzzerInjectionPoint(26);
        Int32Array.toString = f23;
FuzzerInjectionPoint(27);
        const v29 = v24.__proto__;
FuzzerInjectionPoint(28);
        const v30 = v29?.includes;
FuzzerInjectionPoint(29);
        try { new v30(v8); } catch (e) {}
FuzzerInjectionPoint(30);
        const v32 = v29.pop(Int32Array, Int32Array);
FuzzerInjectionPoint(31);
        function f33() {
FuzzerInjectionPoint(32);
            const v36 = new Uint16Array();
FuzzerInjectionPoint(33);
            v36["-4096"];
FuzzerInjectionPoint(34);
            return f33;
FuzzerInjectionPoint(35);
        }
FuzzerInjectionPoint(36);
        f33();
FuzzerInjectionPoint(37);
        const v39 = f33();
FuzzerInjectionPoint(38);
        const v41 = /\u{12345}\u{23456}/dvi;
FuzzerInjectionPoint(39);
        function f42(a43, a44) {
FuzzerInjectionPoint(40);
            %OptimizeFunctionOnNextCall(v39);
FuzzerInjectionPoint(41);
            v39();
FuzzerInjectionPoint(42);
        }
FuzzerInjectionPoint(43);
        v41.toString = f42;
FuzzerInjectionPoint(44);
        class C46 extends Set {

            [v41] = v41;

        }
FuzzerInjectionPoint(47);
        v32 ?? v32;
FuzzerInjectionPoint(48);
        const v48 = [];
FuzzerInjectionPoint(49);
        v48[0] = v48;
FuzzerInjectionPoint(50);
    }
FuzzerInjectionPoint(51);
    return v24;
FuzzerInjectionPoint(52);
}
FuzzerInjectionPoint(53);
f25.arguments;
FuzzerInjectionPoint(54);
f25();
FuzzerInjectionPoint(55);
f25();