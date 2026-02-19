
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
function f2() {
FuzzerInjectionPoint(2);
}
FuzzerInjectionPoint(3);
const v5 = `
FuzzerInjectionPoint(4);
    function F6(a8, a9, a10, a11) {
FuzzerInjectionPoint(5);
        if (!new.target) { throw 'must be called with new'; }
FuzzerInjectionPoint(6);
        try { a9(v5, this, "nYT", "nYT"); } catch (e) {}
FuzzerInjectionPoint(7);
    }
FuzzerInjectionPoint(8);
    function f13() {
FuzzerInjectionPoint(9);
        const v14 = new F6(v5, F6, v5, f13);
FuzzerInjectionPoint(10);
        const v15 = v14.toLocaleString;
FuzzerInjectionPoint(11);
        try { new v15(); } catch (e) {}
FuzzerInjectionPoint(12);
        return f13;
FuzzerInjectionPoint(13);
    }
FuzzerInjectionPoint(14);
    let v17;
FuzzerInjectionPoint(15);
    try { v17 = new f13(); } catch (e) {}
FuzzerInjectionPoint(16);
    v17.d = v17;
FuzzerInjectionPoint(17);
    /\u{12345}\u{23456}/dvi;
FuzzerInjectionPoint(18);
    const v19 = ("10000").matchAll(f13);
FuzzerInjectionPoint(19);
    try { v19.reduce(f2); } catch (e) {}
FuzzerInjectionPoint(20);
`;
FuzzerInjectionPoint(21);
eval(v5);
FuzzerInjectionPoint(22);